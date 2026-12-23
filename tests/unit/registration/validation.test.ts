import { describe, expect, it } from "vitest";

import {
  describePasswordProblems,
  normalizeEmail,
  registrationSchema
} from "@/lib/validation/registration";

/**
 * The validation of the fields of the registration. The form and the server share
 * this schema, so these rules are the ones the person sees and the ones the
 * server accepts.
 */
const validInput = {
  privateDevelopmentName: "Privada Los Nogales",
  kind: "private_development" as const,
  postalCode: "06700",
  personName: "Ana López",
  email: "Ana.Lopez@Example.com",
  password: "Privada2026!",
  privacyAccepted: true
};

function issueOf(result: ReturnType<typeof registrationSchema.safeParse>, field: string) {
  return result.error?.issues.find((issue) => issue.path.join(".") === field);
}

describe("the validation of the registration", () => {
  it("accepts a complete and correct registration", () => {
    const result = registrationSchema.safeParse(validInput);

    expect(result.success).toBe(true);
  });

  it("does not accept a private development without a name", () => {
    const result = registrationSchema.safeParse({ ...validInput, privateDevelopmentName: "   " });

    expect(result.success).toBe(false);
    expect(issueOf(result, "privateDevelopmentName")?.message).toContain("nombre");
  });

  it("does not accept a private development with a name longer than 120 characters", () => {
    const result = registrationSchema.safeParse({
      ...validInput,
      privateDevelopmentName: "a".repeat(121)
    });

    expect(result.success).toBe(false);
    expect(issueOf(result, "privateDevelopmentName")?.message).toContain("120");
  });

  it("does not accept a kind that is neither a private development nor an apartment building", () => {
    const result = registrationSchema.safeParse({ ...validInput, kind: "warehouse" });

    expect(result.success).toBe(false);
    expect(issueOf(result, "kind")?.message).toContain("privada");
  });

  it("does not accept a postal code that is not five digits", () => {
    const result = registrationSchema.safeParse({ ...validInput, postalCode: "6700" });

    expect(result.success).toBe(false);
    expect(issueOf(result, "postalCode")?.message).toContain("código postal");
  });

  it("does not accept an email that is not an address", () => {
    const result = registrationSchema.safeParse({ ...validInput, email: "ana@@example.com" });

    expect(result.success).toBe(false);
    expect(issueOf(result, "email")?.message).toContain("correo");
  });

  it("does not accept a person without a name", () => {
    const result = registrationSchema.safeParse({ ...validInput, personName: "" });

    expect(result.success).toBe(false);
    expect(issueOf(result, "personName")?.message).toContain("nombre");
  });

  it("does not accept a registration that does not accept the notice of privacy", () => {
    const result = registrationSchema.safeParse({ ...validInput, privacyAccepted: false });

    expect(result.success).toBe(false);
    expect(issueOf(result, "privacyAccepted")?.message).toContain("aviso");
  });

  it("says which rules of the password are missing, in Mexican Spanish", () => {
    const problems = describePasswordProblems("corta");

    expect(problems).toHaveLength(3);
    expect(problems.join(" ")).toContain("8");
    expect(problems.join(" ")).toContain("número");
    expect(problems.join(" ")).toContain("símbolo");
  });

  it("accepts a password that meets every rule", () => {
    expect(describePasswordProblems("Privada2026!")).toEqual([]);
  });

  it("normalizes the email, trimming it and taking it to lower case", () => {
    expect(normalizeEmail("  Ana.Lopez@Example.COM ")).toBe("ana.lopez@example.com");
  });

  it("normalizes the email that the schema accepts", () => {
    const result = registrationSchema.safeParse(validInput);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("ana.lopez@example.com");
    }
  });
});
