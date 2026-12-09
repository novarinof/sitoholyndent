"use client";

import { useActionState } from "react";
import { login } from "./actions";

export default function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="mx-auto mt-10 max-w-sm space-y-3">
      <input type="hidden" name="da" value={next} />
      <label htmlFor="pw" className="sr-only">
        Password
      </label>
      <input
        id="pw"
        name="password"
        type="password"
        required
        autoFocus
        autoComplete="current-password"
        placeholder="Password dell'Academy"
        className="w-full rounded-full border border-line bg-white px-5 py-3.5 text-[15px] outline-none transition focus:border-ink"
      />
      {state.error && (
        <p role="alert" className="text-center text-sm text-red-600">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-lime px-6 py-3.5 text-[15px] font-semibold text-ink transition hover:bg-lime-600 disabled:opacity-60"
      >
        {pending ? "Verifico…" : "Entra nell'Academy →"}
      </button>
    </form>
  );
}
