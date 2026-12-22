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
