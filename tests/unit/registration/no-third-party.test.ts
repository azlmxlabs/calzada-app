import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { ATTEMPT_COOKIE_NAME } from "@/lib/auth/session";

/**
 * The page loads no third party and sets no session cookie before the sign-in
 * (FR-020). The form has no challenge of a third party, so the protection against
 * abuse is the limit of attempts and nothing else.
 *
 * The check is made over the sources of the product: it looks for a script of
 * another origin, for an address that leaves the site and for a cookie that carries
 * a session before the person signs in.
 */
const root = process.cwd();

/** Every source of a folder, with the folders inside it. */
function sourcesOf(folder: string): string[] {
  const found: string[] = [];

  for (const entry of readdirSync(folder)) {
    const path = join(folder, entry);

    if (statSync(path).isDirectory()) {
      found.push(...sourcesOf(path));
      continue;
    }

    if (/\.(ts|tsx)$/.test(entry)) {
      found.push(path);
    }
  }

  return found;
}

/** The sources of the pages and of the feature of the registration. */
const registrationSources = [
  ...sourcesOf(join(root, "app")),
  ...sourcesOf(join(root, "features", "registration"))
];

describe("the page of the registration", () => {
  it("loads no script of a third party", () => {
    for (const file of registrationSources) {
      const source = readFileSync(file, "utf8");

      expect(source, file).not.toMatch(/<script[^>]+src=/i);
      expect(source, file).not.toMatch(/https?:\/\//i);
    }
  });

  it("asks nothing to a third party in the layout of the application", () => {
    const layout = readFileSync(join(root, "app", "layout.tsx"), "utf8");

    expect(layout).not.toMatch(/https?:\/\//);
    expect(layout).toContain("next/font/google");
  });

  it("only allows scripts of its own origin", () => {
    const config = readFileSync(join(root, "next.config.ts"), "utf8");

    expect(config).toContain("script-src 'self' 'unsafe-inline'");
    expect(config).not.toMatch(/script-src[^;]*https?:\/\//i);
  });
});

describe("the cookies before the sign-in", () => {
  it("sets only the cookie of the attempt", () => {
    const writers: string[] = [];

    for (const file of registrationSources) {
      const source = readFileSync(file, "utf8");

      if (/\.set\(/.test(source) && !file.endsWith("lib/auth/session.ts")) {
        writers.push(file);
      }
    }

    expect(writers).toEqual([]);
  });

  it("names the cookie of the attempt in a way that is not a session", () => {
    expect(ATTEMPT_COOKIE_NAME).not.toMatch(/sb-|auth-token|session/i);
  });

  it("writes the cookie of the attempt where the scripts cannot read it", () => {
    const session = readFileSync(join(root, "lib", "auth", "session.ts"), "utf8");

    expect(session).toContain("httpOnly: true");
    expect(session).toContain('sameSite: "lax"');
  });
});
