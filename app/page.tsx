import Link from "next/link";

export default function HomePage() {
  return (
    <section className="hero">
      <h1>Organize suas tarefas</h1>
      <p className="muted">
        Projeto de estudo: Next.js 16 + NextAuth + Neon (Postgres) + Drizzle.
      </p>
      <div className="actions actions-center">
        <Link href="/cadastro" className="btn">
          Criar conta
        </Link>
        <Link href="/tarefas" className="btn btn-ghost">
          Ver minhas tarefas
        </Link>
      </div>
    </section>
  );
}
