import { TodoList } from "@/components/todo-list";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">Simple Todo</p>
        <h1>Minimal todo list.</h1>
        <p className="subtitle">
          Add, edit, and delete your todos in one clean workspace.
        </p>
      </section>
      <TodoList />
    </main>
  );
}
