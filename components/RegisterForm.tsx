"use client";

import { useActionState } from "react";
import { register } from "@/actions/auth";

export default function RegisterForm() {
  const [error, formAction, isPending] = useActionState(register, undefined);

  return (
    <form action={formAction} className="form">
      <label className="field">
        <span>Nome</span>
        <input name="name" type="text" required autoComplete="name" />
      </label>

      <label className="field">
        <span>E-mail</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>

      <label className="field">
        <span>Senha (mín. 6 caracteres)</span>
        <input name="password" type="password" required minLength={6} autoComplete="new-password" />
      </label>

      <label className="field">
        <span>Confirmar senha</span>
        <input name="confirmPassword" type="password" required minLength={6} autoComplete="new-password" />
      </label>

      {error && <p className="alert alert-error">{error}</p>}

      <button type="submit" className="btn btn-full" disabled={isPending}>
        {isPending ? "Criando conta..." : "Criar conta"}
      </button>
    </form>
  );
}
