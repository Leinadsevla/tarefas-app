import Link from "next/link";
import LoginForm from "@/components/LoginForm";

type LoginPageProps = {
  searchParams: Promise<{ cadastro?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { cadastro } = await searchParams;

  return (
    <section className="card card-narrow">
      <h1>Entrar</h1>

      {cadastro === "ok" && (
        <p className="alert alert-success">Conta criada! Faça login.</p>
      )}

      <LoginForm />

      <p className="muted center">
        Não tem conta? <Link href="/cadastro">Cadastre-se</Link>
      </p>
    </section>
  );
}
