/**
 * The provider of the transactional email.
 *
 * The feature never talks to the provider directly: it asks for an email and the
 * provider sends it. The provider can therefore be changed without touching the
 * feature, and the tests can work with the fake of this module.
 */

export interface EmailMessage {
  /** The address of the person. */
  to: string;
  /** The subject of the message. */
  subject: string;
  /** The body in plain text. */
  text: string;
  /** The body in HTML. */
  html: string;
}

export interface EmailProvider {
  send(message: EmailMessage): Promise<void>;
}

/** The error of the delivery. The page tells the person that the code did not leave. */
export class EmailDeliveryError extends Error {
  readonly status: number | undefined;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "EmailDeliveryError";
    this.status = status;
  }
}

export interface ResendConfiguration {
  /** The key of the account of the provider. It lives only in the server. */
  apiKey: string;
  /** The sender, a domain of the company that is verified in the provider. */
  from: string;
}

/**
 * The provider of Resend, called with a single request to its REST interface, with
 * no library of the provider.
 */
export function createResendProvider(configuration: ResendConfiguration): EmailProvider {
  return {
    async send(message: EmailMessage): Promise<void> {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${configuration.apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: configuration.from,
          to: [message.to],
          subject: message.subject,
          text: message.text,
          html: message.html
        })
      });

      if (!response.ok) {
        throw new EmailDeliveryError(
          "El proveedor de correo no pudo enviar el mensaje.",
          response.status
        );
      }
    }
  };
}

/**
 * The fake of the tests. It keeps what it was asked to send, so that the test can
 * read the code that the feature would have sent.
 */
export function createFakeEmailProvider(): { provider: EmailProvider; sent: EmailMessage[] } {
  const sent: EmailMessage[] = [];

  return {
    provider: {
      async send(message: EmailMessage): Promise<void> {
        sent.push(message);
      }
    },
    sent
  };
}
