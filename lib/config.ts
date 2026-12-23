import { z } from "zod";

/**
 * The configuration of the application.
 *
 * The constitution asks the configuration to be externalised and validated at startup,
 * so that an invalid configuration fails fast and visibly rather than at first use.
 * Nothing here reads a secret, and nothing here is needed by the public page.
 */
type Environment = "development" | "test" | "production";

function readEnvironment(value: string | undefined): Environment {
  if (value === "production" || value === "test") {
    return value;
  }
  return "development";
}

export const config = {
  environment: readEnvironment(process.env.NODE_ENV),
  /** The name of the product, shown in the metadata of the pages. */
  productName: "Calzada App",
  /** The public address of the site. The operating company decides it. */
  publicUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
} as const;

/**
 * The configuration of the server: the platform of the data and of the identity,
 * the provider of the email, the key that protects the password and the secret of
 * the scheduled route.
 *
 * Every one of them is required. A missing one is a configuration error, and it is
 * reported with the name of the variable that is missing, so that whoever fills the
 * environment knows exactly what to do.
 */
const serverEnvironmentSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z
    .string()
    .min(1, { message: "Falta la dirección del proyecto de Supabase." }),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z
    .string()
    .min(20, { message: "Falta la clave pública de Supabase." }),
  SUPABASE_SERVICE_ROLE_KEY: z
    .string()
    .min(20, { message: "Falta la clave de servicio de Supabase." }),
  SUPABASE_PROJECT_REF: z
    .string()
    .min(8, { message: "Falta el identificador del proyecto de Supabase." }),
  PASSWORD_CIPHER_KEY: z.string().min(32, { message: "Falta la clave que protege la contraseña." }),
  RESEND_API_KEY: z.string().min(16, { message: "Falta la clave del proveedor de correo." }),
  EMAIL_FROM: z.string().min(3, { message: "Falta el remitente del correo." }),
  CRON_SECRET: z.string().min(16, { message: "Falta el secreto de la ruta programada." })
});

export type ServerEnvironment = z.infer<typeof serverEnvironmentSchema>;

/**
 * The error of the configuration. It names the variables that are missing, because
 * the person who fills the environment is the one who can fix it.
 */
export class ConfigurationError extends Error {
  readonly missing: string[];

  constructor(missing: string[], detail?: string) {
    super(
      missing.length > 0
        ? `Faltan variables de entorno: ${missing.join(", ")}.${detail ? ` ${detail}` : ""}`
        : `La configuración del servidor no es válida.${detail ? ` ${detail}` : ""}`
    );
    this.name = "ConfigurationError";
    this.missing = missing;
  }
}

/**
 * Reads the configuration of the server and validates it. It throws when a variable
 * is missing, so that the failure is visible and happens before the first use.
 */
export function readServerEnvironment(
  environment: NodeJS.ProcessEnv = process.env
): ServerEnvironment {
  const result = serverEnvironmentSchema.safeParse(environment);

  if (!result.success) {
    const missing = result.error.issues.map((issue) => issue.path.join("."));
    const detail = result.error.issues[0]?.message;

    throw new ConfigurationError(missing, detail);
  }

  return result.data;
}

let cached: ServerEnvironment | undefined;

/**
 * The configuration of the server, read once. The features that need it ask for it
 * when they run, and the startup of the server checks it too.
 */
export function getServerEnvironment(): ServerEnvironment {
  if (!cached) {
    cached = readServerEnvironment();
  }
  return cached;
}
