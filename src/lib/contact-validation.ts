/**
 * Regras de validação do formulário de contato.
 * Compartilhadas entre cliente (feedback imediato) e servidor (fonte de verdade).
 */

export interface ContactInput {
  name: string;
  email: string;
  company: string;
  message: string;
  consent: boolean;
}

export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 160 },
  company: { max: 120 },
  message: { min: 10, max: 2000 },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeContact(raw: Record<string, unknown>): ContactInput {
  const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
  return {
    name: text(raw.name).replace(/\s+/g, " "),
    email: text(raw.email).toLowerCase(),
    company: text(raw.company).replace(/\s+/g, " "),
    message: text(raw.message),
    consent: raw.consent === true || raw.consent === "on" || raw.consent === "true",
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};

  if (!input.name) errors.name = "Informe seu nome.";
  else if (input.name.length < LIMITS.name.min) errors.name = "O nome deve ter ao menos 2 caracteres.";
  else if (input.name.length > LIMITS.name.max) errors.name = `Use no máximo ${LIMITS.name.max} caracteres.`;

  if (!input.email) errors.email = "Informe seu e-mail.";
  else if (input.email.length > LIMITS.email.max || !EMAIL_PATTERN.test(input.email))
    errors.email = "Informe um e-mail válido, por exemplo nome@empresa.com.br.";

  if (input.company.length > LIMITS.company.max) errors.company = `Use no máximo ${LIMITS.company.max} caracteres.`;

  if (!input.message) errors.message = "Escreva sua mensagem.";
  else if (input.message.length < LIMITS.message.min) errors.message = "Conte um pouco mais (mínimo de 10 caracteres).";
  else if (input.message.length > LIMITS.message.max) errors.message = `Use no máximo ${LIMITS.message.max} caracteres.`;

  if (!input.consent) errors.consent = "É necessário autorizar o uso dos dados para retornarmos o contato.";

  return errors;
}
