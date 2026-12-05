import Link from "next/link";
import { redirect } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { tasks } from "@/db/schema";
import { deleteTask, toggleTask } from "@/actions/tasks";
import DeleteButton from "@/components/DeleteButton";

// READ: lista as tarefas do usuário logado
export default async function TarefasPage() {
  // 2ª camada de proteção (a 1ª é o proxy.ts)
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const myTasks = await db
    .select()
    .from(tasks)
    .where(eq(tasks.userId, session.user.id))
    .orderBy(desc(tasks.createdAt));

  const doneCount = myTasks.filter((t) => t.done).length;

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Minhas tarefas</h1>
          <p className="muted">
            {doneCount} de {myTasks.length} concluídas
          </p>
        </div>
        <Link href="/tarefas/nova" className="btn">
          + Nova tarefa
        </Link>
      </div>

      {myTasks.length === 0 ? (
        <div className="card empty">
          <p>Você ainda não tem tarefas.</p>
          <Link href="/tarefas/nova">Criar a primeira</Link>
        </div>
      ) : (
        <ul className="task-list">
          {myTasks.map((task) => (
            <li key={task.id} className={`task ${task.done ? "task-done" : ""}`}>
              <form action={toggleTask.bind(null, task.id, task.done)}>
                <button
                  type="submit"
                  className="check"
                  aria-label={task.done ? "Marcar como pendente" : "Marcar como feita"}
                >
                  {task.done ? "✓" : ""}
                </button>
              </form>

              <div className="task-body">
                <strong className="task-title">{task.title}</strong>
                {task.description && <p className="muted">{task.description}</p>}
              </div>

              <div className="task-actions">
                <Link href={`/tarefas/${task.id}/editar`} className="btn btn-ghost btn-sm">
                  Editar
                </Link>
                <form action={deleteTask.bind(null, task.id)}>
                  <DeleteButton />
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
