/**
 * Accesso all'Academy con password (lato server, mai inviata al browser).
 * La password si può cambiare su Vercel con la variabile ACADEMY_PASSWORD.
 * Se non è impostata vale quella scelta da Fabio il 9 dicembre 2026,
 * salvata qui solo come impronta SHA-256 (non come testo).
 */
export const ACADEMY_COOKIE = "hd_academy";
const DEFAULT_PASSWORD_SHA256 = "81c321872264083a8176398726134684fe99b8bc337710d80dabae1f4a948427";

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function passwordHash() {
  const env = process.env.ACADEMY_PASSWORD;
  return env ? sha256(env) : DEFAULT_PASSWORD_SHA256;
}

/** Valore del cookie per chi ha inserito la password giusta: cambia se cambia la password. */
export async function academyToken() {
  return sha256(`holyndent-academy:${await passwordHash()}`);
}

export async function checkPassword(input: string) {
  return (await sha256(input)) === (await passwordHash());
}
