import Link from "next/link";
import { connection } from "next/server";
import { auth } from "@/auth";
import { logout } from "@/actions/auth";

export default async function Header() {
  // A sessão é de cada usuário: espera a requisição chegar antes de lê-la.
  // Sem isso, o NextAuth usa crypto durante o prerender e o Next 16 reclama.
  await connection();
  const session = await auth();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          ✓ Tarefas
        </Link>

        <nav className="nav">
          {session?.user ? (
            <>
              <span className="muted">Olá, {session.user.name}</span>
              <Link href="/tarefas">Minhas tarefas</Link>
              <form action={logout}>
                <button type="submit" className="btn btn-ghost">
                  Sair
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login">Entrar</Link>
              <Link href="/cadastro" className="btn">
                Criar conta
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
