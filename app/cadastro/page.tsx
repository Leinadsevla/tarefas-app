import Link from "next/link";
import RegisterForm from "@/components/RegisterForm";

export default function CadastroPage() {
  return (
    <section className="card card-narrow">
      <h1>Criar conta</h1>

      <RegisterForm />

      <p className="muted center">
        Já tem conta? <Link href="/login">Entrar</Link>
      </p>
    </section>
  );
}
