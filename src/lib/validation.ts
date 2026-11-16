import { normalizeWhitespace } from "@/lib/text";

export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 60;

export type ValidationResult =
  | { valid: true; value: string }
  | { valid: false; message: string };

export function validateClientName(raw: string): ValidationResult {
  const value = normalizeWhitespace(raw);

  if (value.length < MIN_NAME_LENGTH) {
    return { valid: false, message: "Informe seu nome para montarmos a mensagem." };
  }
  if (value.length > MAX_NAME_LENGTH) {
    return { valid: false, message: `Use no máximo ${MAX_NAME_LENGTH} caracteres.` };
  }
  return { valid: true, value };
}
