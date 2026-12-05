import { notFound, redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { tasks } from "@/db/schema";
import { updateTask } from "@/actions/tasks";
import TaskForm from "@/components/TaskForm";

type EditarPageProps = {
  params: Promise<{ id: string }>; // no Next.js 15+ params é uma Promise
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// UPDATE
export default async function EditarTarefaPage({ params }: EditarPageProps) {
  const { id } = await params;
  if (!UUID_REGEX.test(id)) notFound(); // evita erro do Postgres com id inválido

  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  // Busca a tarefa SÓ se for do usuário logado
  const [task] = await db
    .select()
    .from(tasks)
    .where(and(eq(tasks.id, id), eq(tasks.userId, session.user.id)))
    .limit(1);

  if (!task) notFound();

  return (
    <section className="card card-narrow">
      <h1>Editar tarefa</h1>
      <TaskForm
        action={updateTask.bind(null, task.id)}
        defaultTitle={task.title}
        defaultDescription={task.description ?? ""}
        submitLabel="Salvar alterações"
      />
    </section>
  );
}
