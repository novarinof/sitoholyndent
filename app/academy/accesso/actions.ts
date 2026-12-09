"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACADEMY_COOKIE, academyToken, checkPassword } from "@/lib/academyAuth";

export async function login(_prev: { error?: string }, form: FormData): Promise<{ error?: string }> {
  const password = String(form.get("password") ?? "");
  const next = String(form.get("da") ?? "/academy");
  if (!(await checkPassword(password))) return { error: "Password non corretta. Riprova." };
  (await cookies()).set(ACADEMY_COOKIE, await academyToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/academy",
    maxAge: 60 * 60 * 24 * 90,
  });
  redirect(next.startsWith("/academy") && !next.startsWith("/academy/accesso") ? next : "/academy");
}
