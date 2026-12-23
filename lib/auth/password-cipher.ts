import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

/**
 * The protection of the password of the pending attempt.
 *
 * The password travels protected, because the account is created at the confirmation
 * and the platform needs the password in the clear at that moment. The row of the
 * attempt never holds a readable password: it holds this text, and it is deleted
 * with the attempt.
 */

const ALGORITHM = "aes-256-gcm";
const VERSION = "v1";
const INITIALIZATION_VECTOR_LENGTH = 12;

/**
 * The key of the environment, which is a key of 32 bytes in base64. A key of
 * another length is a configuration error, and it fails loudly.
 */
function keyOf(secret: string): Buffer {
  const key = Buffer.from(secret, "base64");

  if (key.length !== 32) {
    throw new Error("La clave que protege la contraseña debe ser de 32 bytes en base64.");
  }

  return key;
}

/**
 * Protects the password. The vector of initialization is random, so the same
 * password never travels twice in the same shape.
 */
export function encryptPassword(password: string, secret: string): string {
  const initializationVector = randomBytes(INITIALIZATION_VECTOR_LENGTH);
  const cipher = createCipheriv(ALGORITHM, keyOf(secret), initializationVector);
  const encrypted = Buffer.concat([cipher.update(password, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return [
    VERSION,
    initializationVector.toString("base64"),
    tag.toString("base64"),
    encrypted.toString("base64")
  ].join(".");
}

/**
 * Opens the password. A text that was changed, or a key that is not the one, fails
 * here instead of returning a password that is not the right one.
 */
export function decryptPassword(payload: string, secret: string): string {
  const [version, vector, authenticationTag, encryptedText] = payload.split(".");

  if (!version || !vector || !authenticationTag || !encryptedText || version !== VERSION) {
    throw new Error("El contenido protegido de la contraseña no es válido.");
  }

  const initializationVector = Buffer.from(vector, "base64");
  const tag = Buffer.from(authenticationTag, "base64");
  const encrypted = Buffer.from(encryptedText, "base64");
  const decipher = createDecipheriv(ALGORITHM, keyOf(secret), initializationVector);

  decipher.setAuthTag(tag);

  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
}
