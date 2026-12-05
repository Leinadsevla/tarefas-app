"use client";

import { useActionState } from "react";
import { login } from "@/actions/auth";

export default function LoginForm() {
  const [error, formAction, isPending] = useActionState(login, undefined);

  return (
    <form action={formAction} className="form">
      <label className="field">
        <span>E-mail</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>

      <label className="field">
        <span>Senha</span>
        <input name="password" type="password" required autoComplete="current-password" />
      </label>

      {error && <p className="alert alert-error">{error}</p>}

      <button type="submit" className="btn btn-full" disabled={isPending}>
        {isPending ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
