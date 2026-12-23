import type { EmailMessage } from "@/lib/email/provider";

/**
 * The copy of the email of the confirmation. It is written in Mexican Spanish, it
 * names the private development and it says how long the code lasts.
 */

export interface ConfirmationEmailInput {
  /** The name the person stated for their private development. */
  privateDevelopmentName: string;
  /** The six digits that were sent. */
  code: string;
  /** The minutes the code lasts. */
  expirationMinutes: number;
}

/**
 * The subject and the body of the confirmation. The body is plain text, and the
 * HTML version says the same thing, because some readers only show one of them.
 */
export function buildConfirmationEmail(input: ConfirmationEmailInput): Omit<EmailMessage, "to"> {
  const subject = `Tu código para registrar ${input.privateDevelopmentName}`;
  const text = [
    "Hola:",
    "",
    `Tu código para registrar la privada ${input.privateDevelopmentName} es ${input.code}.`,
    "",
    `El código vence en ${input.expirationMinutes} minutos. Si ya venció, pide uno nuevo desde la pantalla de confirmación.`,
    "",
    "Si no fuiste tú quien empezó este registro, puedes ignorar este mensaje."
  ].join("\n");
  const html = [
    "<p>Hola:</p>",
    `<p>Tu código para registrar la privada <strong>${input.privateDevelopmentName}</strong> es <strong>${input.code}</strong>.</p>`,
    `<p>El código vence en ${input.expirationMinutes} minutos. Si ya venció, pide uno nuevo desde la pantalla de confirmación.</p>`,
    "<p>Si no fuiste tú quien empezó este registro, puedes ignorar este mensaje.</p>"
  ].join("");

  return { subject, text, html };
}
