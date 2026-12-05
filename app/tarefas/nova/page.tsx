import { createTask } from "@/actions/tasks";
import TaskForm from "@/components/TaskForm";

// CREATE
export default function NovaTarefaPage() {
  return (
    <section className="card card-narrow">
      <h1>Nova tarefa</h1>
      <TaskForm action={createTask} submitLabel="Criar tarefa" />
    </section>
  );
}
