export const EMAIL_REGEX = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;

export const CONTACT_LIMITS = { firstname: 80, lastname: 80, email: 200, description: 4000 } as const;

export type ContactFields = Record<keyof typeof CONTACT_LIMITS, string>;

type ParseResult =
  | { ok: true; isBot: boolean; data: ContactFields }
  | { ok: false; error: string };

const asText = (value: unknown) => (typeof value === "string" ? value.trim() : "");
// Names end up in email headers, so keep them on one line.
const asLine = (value: unknown) => asText(value).replace(/[\u0000-\u001f\u007f]+/g, " ");

export function parseContact(input: unknown): ParseResult {
  const body = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const data: ContactFields = {
    firstname: asLine(body.firstname),
    lastname: asLine(body.lastname),
    email: asText(body.email),
    description: asText(body.description),
  };

  if (!data.firstname || !data.email || !data.description) return { ok: false, error: "Missing required fields" };
  if (!EMAIL_REGEX.test(data.email)) return { ok: false, error: "Enter a valid email address." };
  for (const key of Object.keys(CONTACT_LIMITS) as (keyof ContactFields)[]) {
    if (data[key].length > CONTACT_LIMITS[key]) return { ok: false, error: "That message is too long." };
  }

  return { ok: true, isBot: asText(body.website) !== "", data };
}
