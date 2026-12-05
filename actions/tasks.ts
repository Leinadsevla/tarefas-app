"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { tasks } from "@/db/schema";

export type TaskFormState = { error?: string } | undefined;

// Segurança: toda action confere a sessão de novo (o proxy sozinho não basta)
async function getUserId(): Promise<string> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return session.user.id;
}

function readTaskForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  return { title, description: description || null };
}

// CREATE
export async function createTask(
  _prevState: TaskFormState,
  formData: FormData
): Promise<TaskFormState> {
  const userId = await getUserId();
  const { title, description } = readTaskForm(formData);
  if (title.length < 3) return { error: "O título precisa ter pelo menos 3 caracteres." };

  await db.insert(tasks).values({ title, description, userId });

  revalidatePath("/tarefas");
  redirect("/tarefas");
}

// UPDATE
export async function updateTask(
  id: string,
  _prevState: TaskFormState,
  formData: FormData
): Promise<TaskFormState> {
  const userId = await getUserId();
  const { title, description } = readTaskForm(formData);
  if (title.length < 3) return { error: "O título precisa ter pelo menos 3 caracteres." };

  // O filtro por userId garante que ninguém edita tarefa de outra pessoa
  await db
    .update(tasks)
    .set({ title, description, updatedAt: new Date() })
    .where(and(eq(tasks.id, id), eq(tasks.userId, userId)));

  revalidatePath("/tarefas");
  redirect("/tarefas");
}

// UPDATE (marcar como feita / não feita)
export async function toggleTask(id: string, done: boolean) {
  const userId = await getUserId();
  await db
    .update(tasks)
    .set({ done: !done, updatedAt: new Date() })
    .where(and(eq(tasks.id, id), eq(tasks.userId, userId)));

  revalidatePath("/tarefas");
}

// DELETE
export async function deleteTask(id: string) {
  const userId = await getUserId();
  await db
    .delete(tasks)
    .where(and(eq(tasks.id, id), eq(tasks.userId, userId)));

  revalidatePath("/tarefas");
}
