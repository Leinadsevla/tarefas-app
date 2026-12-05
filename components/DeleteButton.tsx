"use client";

// Botão com confirmação. Precisa ser Client Component por causa do confirm().
export default function DeleteButton() {
  return (
    <button
      type="submit"
      className="btn btn-danger btn-sm"
      onClick={(event) => {
        if (!confirm("Excluir esta tarefa?")) event.preventDefault();
      }}
    >
      Excluir
    </button>
  );
}
