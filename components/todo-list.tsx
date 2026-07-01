"use client";

import { useEffect, useState } from "react";

import type { Todo } from "@/lib/todo-types";
import {
  addTodo,
  loadTodos,
  removeTodo,
  syncTodos,
  toggleTodoEditing,
  updateTodo,
} from "@/lib/todo-store";
import { TodoForm } from "@/components/todo-form";
import { TodoItem } from "@/components/todo-item";

export function TodoList() {
  const [items, setItems] = useState<Todo[]>([]);

  useEffect(() => {
    setItems(loadTodos());
  }, []);

  useEffect(() => {
    syncTodos(items);
  }, [items]);

  const handleAdd = (text: string) => {
    setItems((current) => addTodo(current, text));
  };

  const handleEdit = (id: string, text: string) => {
    setItems((current) => updateTodo(current, id, text));
  };

  const handleDelete = (id: string) => {
    setItems((current) => removeTodo(current, id));
  };

  const handleStartEdit = (id: string) => {
    setItems((current) => toggleTodoEditing(current, id, true));
  };

  const handleCancelEdit = (id: string) => {
    setItems((current) => toggleTodoEditing(current, id, false));
  };

  return (
    <section className="todo-card">
      <TodoForm onAdd={handleAdd} />

      {items.length === 0 ? (
        <div className="empty-state">No todos yet. Add one to get started.</div>
      ) : (
        <div className="todo-list">
          {items.map((item) => (
            <TodoItem
              key={item.id}
              item={item}
              onCancelEdit={handleCancelEdit}
              onDelete={handleDelete}
              onEdit={handleEdit}
              onStartEdit={handleStartEdit}
            />
          ))}
        </div>
      )}
    </section>
  );
}
