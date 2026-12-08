"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { solutions } from "@/data/solutions";
import {
  LIMITS,
  normalizeContact,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact-validation";
import { cn } from "@/lib/cn";

type Status =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success" }
  | { type: "unavailable"; message: string }
  | { type: "error"; message: string };

const FIELD_ORDER: ContactField[] = ["name", "email", "company", "message", "consent"];

const inputBase =
  "block w-full rounded-xl border bg-white px-4 py-3 text-[0.95rem] text-navy placeholder:text-slate-400 shadow-[0_1px_2px_rgb(11_31_58/0.04)] transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4 disabled:bg-surface";

function inputClasses(hasError: boolean) {
  return cn(
    inputBase,
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
      : "border-line hover:border-slate-300 focus:border-brand focus:ring-brand/15",
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const topic = solutions.find((s) => s.slug === searchParams.get("assunto"));
  const prefill = topic ? `Olá! Gostaria de mais informações sobre: ${topic.title}.` : "";
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [messageLength, setMessageLength] = useState(prefill.length);

  const fieldId = (field: ContactField) => `${id}-${field}`;
  const errorId = (field: ContactField) => `${id}-${field}-error`;
  const submitting = status.type === "submitting";
  // Evita envio nativo (GET com dados na URL) antes da hidratação do React.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  function readForm() {
    const form = formRef.current!;
    const fd = new FormData(form);
    return {
      raw: Object.fromEntries(fd.entries()) as Record<string, unknown>,
      data: normalizeContact({ ...Object.fromEntries(fd.entries()), consent: fd.get("consent") === "on" }),
    };
  }

  function validateField(field: ContactField) {
    const { data } = readForm();
    const fieldError = validateContact(data)[field];
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  }

  function handleBlur(field: ContactField) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field);
  }

  function handleChange(field: ContactField) {
    if (touched[field] || errors[field]) validateField(field);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const { raw, data } = readForm();
    const validation = validateContact(data);
    setErrors(validation);
    setTouched({ name: true, email: true, company: true, message: true, consent: true });

    const firstInvalid = FIELD_ORDER.find((field) => validation[field]);
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    setStatus({ type: "submitting" });
    try {
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: raw.website ?? "" }),
      });
      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        code?: string;
        fields?: ContactErrors;
      };

      if (response.ok && body.ok) {
        formRef.current?.reset();
        setMessageLength(0);
        setTouched({});
        setStatus({ type: "success" });
      } else if (body.code === "NOT_CONFIGURED") {
        setStatus({ type: "unavailable", message: body.error ?? "O envio online ainda não está disponível." });
      } else {
        if (body.fields) setErrors(body.fields);
        setStatus({ type: "error", message: body.error ?? "Não foi possível enviar sua mensagem. Tente novamente." });
      }
    } catch {
      setStatus({ type: "error", message: "Falha de conexão. Verifique sua internet e tente novamente." });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const showError = (field: ContactField) => Boolean(touched[field] && errors[field]);

  function renderError(field: ContactField) {
    if (!showError(field)) return null;
    return (
      <p id={errorId(field)} className="mt-2 flex items-center gap-1.5 text-sm text-red-600">
        <AlertCircle className="size-4 shrink-0" aria-hidden />
        {errors[field]}
      </p>
    );
  }

  return (
    <form ref={formRef} method="post" noValidate onSubmit={handleSubmit} aria-describedby={`${id}-required`} className="space-y-6">
      <p id={`${id}-required`} className="text-sm text-muted">
        Campos marcados com <span className="text-red-600">*</span> são obrigatórios.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("name")} className="mb-2 block text-sm font-medium text-navy">
            Nome <span className="text-red-600">*</span>
          </label>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name.max}
            placeholder="Seu nome completo"
            disabled={submitting}
            aria-invalid={showError("name")}
            aria-describedby={showError("name") ? errorId("name") : undefined}
            onBlur={() => handleBlur("name")}
            onChange={() => handleChange("name")}
            className={inputClasses(showError("name"))}
          />
          {renderError("name")}
        </div>

        <div>
          <label htmlFor={fieldId("email")} className="mb-2 block text-sm font-medium text-navy">
            E-mail <span className="text-red-600">*</span>
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email.max}
            placeholder="nome@empresa.com.br"
            disabled={submitting}
            aria-invalid={showError("email")}
            aria-describedby={showError("email") ? errorId("email") : undefined}
            onBlur={() => handleBlur("email")}
            onChange={() => handleChange("email")}
            className={inputClasses(showError("email"))}
          />
          {renderError("email")}
        </div>
      </div>

      <div>
        <label htmlFor={fieldId("company")} className="mb-2 block text-sm font-medium text-navy">
          Empresa <span className="font-normal text-muted">(opcional)</span>
        </label>
        <input
          id={fieldId("company")}
          name="company"
          type="text"
          autoComplete="organization"
          maxLength={LIMITS.company.max}
          placeholder="Nome da empresa"
          disabled={submitting}
          aria-invalid={showError("company")}
          aria-describedby={showError("company") ? errorId("company") : undefined}
          onBlur={() => handleBlur("company")}
          onChange={() => handleChange("company")}
          className={inputClasses(showError("company"))}
        />
        {renderError("company")}
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between gap-4">
          <label htmlFor={fieldId("message")} className="block text-sm font-medium text-navy">
            Mensagem <span className="text-red-600">*</span>
          </label>
          <span className="text-xs tabular-nums text-muted" aria-hidden>
            {messageLength}/{LIMITS.message.max}
          </span>
        </div>
        <textarea
          id={fieldId("message")}
          name="message"
          rows={6}
          required
          maxLength={LIMITS.message.max}
          defaultValue={prefill || undefined}
          placeholder="Conte o que você procura: comprar, vender, alugar, avaliar um imóvel…"
          disabled={submitting}
          aria-invalid={showError("message")}
          aria-describedby={showError("message") ? errorId("message") : undefined}
          onBlur={() => handleBlur("message")}
          onChange={(event) => {
            setMessageLength(event.target.value.length);
            handleChange("message");
          }}
          className={cn(inputClasses(showError("message")), "resize-y")}
        />
        {renderError("message")}
      </div>

      {/* Honeypot anti-spam: oculto para pessoas e tecnologias assistivas */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Não preencha este campo</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id={fieldId("consent")}
            name="consent"
            type="checkbox"
            disabled={submitting}
            aria-invalid={showError("consent")}
            aria-describedby={showError("consent") ? errorId("consent") : undefined}
            onBlur={() => handleBlur("consent")}
            onChange={() => {
              setTouched((prev) => ({ ...prev, consent: true }));
              validateField("consent");
            }}
            className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-line accent-brand"
          />
          <label htmlFor={fieldId("consent")} className="cursor-pointer text-sm leading-relaxed text-muted">
            Autorizo a V.R.C Imobiliária a utilizar os dados informados exclusivamente para responder a este contato,
            conforme a Lei Geral de Proteção de Dados (LGPD). <span className="text-red-600">*</span>
          </label>
        </div>
        {renderError("consent")}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={submitting || !hydrated} className="w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Enviando…
            </>
          ) : (
            <>
              Enviar mensagem
              <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
            </>
          )}
        </Button>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status.type === "success" && (
          <div className="flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            <CheckCircle2 className="size-5 shrink-0" aria-hidden />
            <p>
              <strong className="font-semibold">Mensagem enviada com sucesso.</strong> Obrigado pelo contato! Retornaremos
              em breve.
            </p>
          </div>
        )}
        {status.type === "unavailable" && (
          <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <Info className="size-5 shrink-0" aria-hidden />
            <p>
              {status.message} Seus dados não foram enviados nem armazenados.{" "}
              <Link href="#canais" className="font-semibold underline underline-offset-2">
                Ver canais de atendimento
              </Link>
            </p>
          </div>
        )}
        {status.type === "error" && (
          <div role="alert" className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle className="size-5 shrink-0" aria-hidden />
            <p>{status.message}</p>
          </div>
        )}
      </div>
    </form>
  );
}
