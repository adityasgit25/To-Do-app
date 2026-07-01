"use client";

import type { Todo } from "@/lib/todo-types";
import type { ChangeEvent } from "react";
import { useState } from "react";

type TodoItemProps = {
  item: Todo;
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  onStartEdit: (id: string) => void;
  onCancelEdit: (id: string) => void;
};

export function TodoItem({
  item,
  onEdit,
  onDelete,
  onStartEdit,
  onCancelEdit,
}: TodoItemProps) {
  const [draft, setDraft] = useState(item.text);

  return (
    <article className="todo-item">
      {item.isEditing ? (
        <>
          <input
            className="edit-input"
            value={draft}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setDraft(event.target.value)}
          />
          <div className="todo-actions">
            <button className="primary-btn" onClick={() => onEdit(item.id, draft)} type="button">
              Save
            </button>
            <button
              className="ghost-btn"
              onClick={() => {
                setDraft(item.text);
                onCancelEdit(item.id);
              }}
              type="button"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <div className="todo-item-row">
          <p className="todo-text">{item.text}</p>
          <div className="todo-actions">
            <button className="small-btn" onClick={() => onStartEdit(item.id)} type="button">
              Edit
            </button>
            <button className="danger-btn" onClick={() => onDelete(item.id)} type="button">
              Delete
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
