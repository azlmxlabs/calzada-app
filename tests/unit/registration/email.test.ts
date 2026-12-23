import { describe, expect, it, vi } from "vitest";

import {
  createFakeEmailProvider,
  createResendProvider,
  EmailDeliveryError,
  type EmailMessage
} from "@/lib/email/provider";
import { buildConfirmationEmail } from "@/lib/email/templates";

/**
 * The email of the confirmation. The provider is behind an interface of the
 * product, so the feature never talks to the provider directly.
 */
describe("the provider of the email", () => {
  it("keeps the message it sends, in the fake of the tests", async () => {
    const { provider, sent } = createFakeEmailProvider();
    const message: EmailMessage = {
      to: "ana@example.com",
      subject: "Tu código",
      text: "123456",
      html: "<p>123456</p>"
    };

    await provider.send(message);

    expect(sent).toHaveLength(1);
    expect(sent[0]?.to).toBe("ana@example.com");
  });

  it("sends the message with a single request to the provider", async () => {
    const fetchMock = vi.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => ({ id: "message-1" })
    }));
    vi.stubGlobal("fetch", fetchMock);

    const provider = createResendProvider({ apiKey: "api-key", from: "calzada@example.com" });
    await provider.send({
      to: "ana@example.com",
      subject: "Tu código",
      text: "123456",
      html: "<p>123456</p>"
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const call = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(String(call[0])).toContain("resend.com");
    const headers = call[1].headers as Record<string, string>;
    expect(headers.Authorization).toContain("api-key");

    vi.unstubAllGlobals();
  });

  it("says that the delivery failed when the provider fails", async () => {
    const fetchMock = vi.fn(async () => ({ ok: false, status: 500, json: async () => ({}) }));
    vi.stubGlobal("fetch", fetchMock);

    const provider = createResendProvider({ apiKey: "api-key", from: "calzada@example.com" });

    await expect(
      provider.send({ to: "ana@example.com", subject: "s", text: "t", html: "h" })
    ).rejects.toBeInstanceOf(EmailDeliveryError);

    vi.unstubAllGlobals();
  });
});

describe("the message of the confirmation", () => {
  it("names the private development and states the code", () => {
    const message = buildConfirmationEmail({
      privateDevelopmentName: "Privada Los Nogales",
      code: "123456",
      expirationMinutes: 15
    });

    expect(message.subject).toContain("Privada Los Nogales");
    expect(message.text).toContain("123456");
    expect(message.text).toContain("15");
  });

  it("is written in Mexican Spanish", () => {
    const message = buildConfirmationEmail({
      privateDevelopmentName: "Privada Los Nogales",
      code: "123456",
      expirationMinutes: 15
    });

    expect(message.text).toContain("código");
    expect(message.text).toContain("minutos");
    expect(message.text).toContain("privada");
  });
});
