import { NextResponse } from "next/server";
import { normalizeContact, validateContact } from "@/lib/contact-validation";

/**
 * Endpoint do formulário de contato.
 *
 * Integração: a mensagem validada é encaminhada (POST JSON) para CONTACT_WEBHOOK_URL —
 * por exemplo um CRM, uma automação (n8n, Make, Power Automate) ou um serviço de e-mail.
 * Sem essa variável, o endpoint responde 503 e o formulário informa ao visitante
 * que o envio online ainda não está disponível. Nenhum envio é simulado.
 */

export const runtime = "nodejs";

const MAX_BODY_BYTES = 10_000;
const RATE_LIMIT = { windowMs: 60_000, max: 5 };
// Limitação simples em memória (por instância). Em produção com múltiplas instâncias,
// prefira um limitador distribuído (ex.: Redis/Upstash) ou o WAF do provedor.
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json(415, { ok: false, error: "Formato de requisição não suportado." });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return json(429, { ok: false, error: "Muitas tentativas em sequência. Aguarde um minuto e tente novamente." });
  }

  let raw: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "Mensagem muito longa." });
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("invalid");
    raw = parsed as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: "Requisição inválida." });
  }

  // Honeypot anti-spam: campo invisível para pessoas, preenchido por robôs.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return json(400, { ok: false, error: "Requisição inválida." });
  }

  const data = normalizeContact(raw);
  const errors = validateContact(data);
  if (Object.keys(errors).length > 0) {
    return json(422, { ok: false, error: "Revise os campos destacados.", fields: errors });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return json(503, {
      ok: false,
      code: "NOT_CONFIGURED",
      error: "O envio online ainda não está disponível. Por favor, utilize os canais de atendimento informados nesta página.",
    });
  }

  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.CONTACT_WEBHOOK_TOKEN) headers.Authorization = `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}`;

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        company: data.company || null,
        message: data.message,
        consent: data.consent,
        source: "site-institucional",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(`[contato] Webhook respondeu com status ${response.status}`);
      return json(502, { ok: false, error: "Não foi possível enviar sua mensagem agora. Tente novamente em instantes." });
    }
    return json(200, { ok: true });
  } catch (error) {
    // Não registrar os dados pessoais do visitante nos logs (LGPD).
    console.error("[contato] Falha ao contatar o webhook:", error instanceof Error ? error.name : "erro desconhecido");
    return json(502, { ok: false, error: "Não foi possível enviar sua mensagem agora. Tente novamente em instantes." });
  }
}
