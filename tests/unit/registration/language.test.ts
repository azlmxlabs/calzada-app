import { describe, expect, it } from "vitest";

import { registrationContent } from "@/features/registration/content";
import { registrationSchema } from "@/lib/validation/registration";

/**
 * The copy of the registration. Everything the person reads is in Mexican
 * Spanish, and every message says what happened and what the person can do.
 */
describe("the copy of the registration", () => {
  it("says that the person will register their private development and become its first administrator", () => {
    expect(registrationContent.intro.title).toContain("privada");
    expect(registrationContent.intro.body).toContain("primer administrador");
  });

  it("names the six fields that the person fills in", () => {
    const labels = registrationContent.fields.map((field) => field.label);

    expect(labels).toHaveLength(6);
    for (const label of labels) {
      expect(label.trim().length).toBeGreaterThan(0);
    }
  });

  it("states the rule of the password and the format of the postal code", () => {
    expect(registrationContent.rules.password).toContain("8");
    expect(registrationContent.rules.postalCode).toContain("cinco");
  });

  it("says that the browser needs JavaScript", () => {
    expect(registrationContent.javascriptNotice).toContain("JavaScript");
  });

  it("carries the brief notice, the complete notice and the label of the acceptance", () => {
    expect(registrationContent.privacy.brief.length).toBeGreaterThan(0);
    expect(registrationContent.privacy.complete.length).toBeGreaterThan(0);
    expect(registrationContent.privacy.acceptanceLabel).toContain("acepto");
  });

  it("marks the complete notice as provisional, because the company writes the legal text", () => {
    expect(registrationContent.privacy.isProvisional).toBe(true);
  });

  it("has a message for every error of the form, in Mexican Spanish", () => {
    const messages = registrationContent.messages;

    expect(messages.invalidField.length).toBeGreaterThan(0);
    expect(messages.registrationFailed).toContain("correo");
    expect(messages.tooManyAttempts).toContain("intentos");
    expect(messages.emailNotSent).toContain("correo");
    expect(messages.privacyNotAccepted).toContain("aviso");
  });

  it("does not write the messages of the errors in English", () => {
    const result = registrationSchema.safeParse({
      privateDevelopmentName: "",
      kind: "private_development",
      postalCode: "6700",
      personName: "",
      email: "not-an-email",
      password: "short",
      privacyAccepted: false
    });

    expect(result.success).toBe(false);
    for (const issue of result.error?.issues ?? []) {
      expect(issue.message.trim().length).toBeGreaterThan(0);
      expect(issue.message).not.toMatch(/Invalid|Required|expected|must be|too small/i);
    }
  });
});
