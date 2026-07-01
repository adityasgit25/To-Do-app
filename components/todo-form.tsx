"use client";

import type { FormEvent } from "react";
import { useState } from "react";

type TodoFormProps = {
  onAdd: (text: string) => void;
};

export function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    onAdd(value);
    setText("");
  };

  return (
    <form className="todo-form" onSubmit={submit}>
      <input
        aria-label="New todo"
        className="todo-input"
        placeholder="Add a new todo"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button className="primary-btn" type="submit">
        Add todo
      </button>
    </form>
  );
}
