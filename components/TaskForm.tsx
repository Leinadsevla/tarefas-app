"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { TaskFormState } from "@/actions/tasks";

type TaskFormProps = {
  action: (state: TaskFormState, formData: FormData) => Promise<TaskFormState>;
  defaultTitle?: string;
  defaultDescription?: string;
  submitLabel: string;
};

// Mesmo formulário para criar e editar
export default function TaskForm({
  action,
  defaultTitle = "",
  defaultDescription = "",
  submitLabel,
}: TaskFormProps) {
  const [state, formAction, isPending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="form">
      <label className="field">
        <span>Título</span>
        <input name="title" type="text" required defaultValue={defaultTitle} maxLength={200} />
      </label>

      <label className="field">
        <span>Descrição (opcional)</span>
        <textarea name="description" rows={4} defaultValue={defaultDescription} />
      </label>

      {state?.error && <p className="alert alert-error">{state.error}</p>}

      <div className="actions">
        <Link href="/tarefas" className="btn btn-ghost">
          Cancelar
        </Link>
        <button type="submit" className="btn" disabled={isPending}>
          {isPending ? "Salvando..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
