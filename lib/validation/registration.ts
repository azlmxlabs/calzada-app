import { z } from "zod";

/**
 * The validation of the registration.
 *
 * The form and the server share this schema, so that what the person sees and what
 * the server accepts cannot drift apart. The rules are the ones of data-model.md and
 * every message is in Mexican Spanish, because it reaches the person.
 */

/** The kind of the home: a private development or an apartment building. */
export const privateDevelopmentKindSchema = z.enum(["private_development", "apartment_building"], {
  error: "Elige si es una privada o un edificio departamental."
});

/** The postal code of Mexico: five digits. */
export const postalCodeSchema = z
  .string()
  .trim()
  .regex(/^[0-9]{5}$/, { message: "El código postal debe tener cinco dígitos." });

/** The rule of the password: eight characters, a letter, a number and a symbol. */
export const passwordSchema = z
  .string()
  .min(8, { message: "La contraseña debe tener al menos 8 caracteres." })
  .regex(/[A-Za-zÁ-ÖØ-öø-ÿ]/, { message: "La contraseña debe tener al menos una letra." })
  .regex(/[0-9]/, { message: "La contraseña debe tener al menos un número." })
  .regex(/[^A-Za-zÁ-ÖØ-öø-ÿ0-9s]/, { message: "La contraseña debe tener al menos un símbolo." });

/**
 * The whole registration, as the form sends it and as the server receives it.
 */
export const registrationSchema = z.object({
  privateDevelopmentName: z
    .string()
    .trim()
    .min(1, { message: "Escribe el nombre de tu privada." })
    .max(120, { message: "El nombre de la privada puede tener hasta 120 caracteres." }),
  kind: privateDevelopmentKindSchema,
  postalCode: postalCodeSchema,
  personName: z
    .string()
    .trim()
    .min(1, { message: "Escribe tu nombre." })
    .max(120, { message: "Tu nombre puede tener hasta 120 caracteres." }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: "Escribe un correo electrónico válido." })),
  password: passwordSchema,
  privacyAccepted: z
    .boolean()
    .refine((accepted) => accepted, { message: "Acepta el aviso de privacidad para continuar." })
});

export type RegistrationInput = z.infer<typeof registrationSchema>;

/**
 * The address of the person, trimmed and in lower case. It is the way the platform
 * compares it with the account that already exists.
 */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * The rules of the password that the password does not meet, in words the person
 * can read. The page shows them one by one.
 */
export function describePasswordProblems(password: string): string[] {
  const problems: string[] = [];

  if (password.length < 8) {
    problems.push("Debe tener al menos 8 caracteres.");
  }
  if (!/[A-Za-zÁ-ÖØ-öø-ÿ]/.test(password)) {
    problems.push("Debe tener al menos una letra.");
  }
  if (!/[0-9]/.test(password)) {
    problems.push("Debe tener al menos un número.");
  }
  if (!/[^A-Za-zÁ-ÖØ-öø-ÿ0-9s]/.test(password)) {
    problems.push("Debe tener al menos un símbolo.");
  }

  return problems;
}
