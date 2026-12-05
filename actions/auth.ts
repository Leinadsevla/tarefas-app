"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";

// Retorno das actions: uma mensagem de erro ou undefined
export type AuthState = string | undefined;

export async function register(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  // Validação simples, sem bibliotecas
  if (name.length < 2) return "Informe seu nome.";
  if (!email.includes("@")) return "Informe um e-mail válido.";
  if (password.length < 6) return "A senha precisa ter pelo menos 6 caracteres.";
  if (password !== confirmPassword) return "As senhas não conferem.";

  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  if (existing) return "Este e-mail já está cadastrado.";

  const passwordHash = await bcrypt.hash(password, 10);
  await db.insert(users).values({ name, email, passwordHash });

  redirect("/login?cadastro=ok");
}

export async function login(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/tarefas",
    });
  } catch (error) {
    if (error instanceof AuthError) return "E-mail ou senha inválidos.";
    throw error; // obrigatório: o redirect do signIn funciona lançando um "erro"
  }
}

export async function logout() {
  await signOut({ redirectTo: "/login" });
}
