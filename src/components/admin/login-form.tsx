"use client";

import { useActionState } from "react";
import { login } from "@/app/(admin)/admin/actions";
import { buttonClass, inputClass } from "./styles";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mx-auto mt-[12vh] max-w-80">
      <h1 className="mb-6 text-[25px] leading-[30px] tracking-[-0.02em]">Área privada</h1>
      <label htmlFor="password" className="text-label mb-1.5 block text-muted">
        Senha
      </label>
      <input
        id="password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
        aria-invalid={error ? true : undefined}
        aria-describedby="login-error"
        className={inputClass}
      />
      <p id="login-error" aria-live="polite" className="text-label mt-2 min-h-5 text-danger">
        {error}
      </p>
      <button type="submit" disabled={pending} className={`${buttonClass} mt-2 w-full`}>
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
