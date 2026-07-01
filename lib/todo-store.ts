import type { Todo } from "@/lib/todo-types";

const STORAGE_KEY = "simple-todo-items";

const createId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const normalize = (value: string) => value.trim();

const readStorage = (): Todo[] => {
  if (typeof window === "undefined") return [];

  const raw = window.sessionStorage.getItem(STORAGE_KEY);

  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as Todo[];
    return Array.isArray(parsed)
      ? parsed.filter(
          (item): item is Todo =>
            typeof item?.id === "string" &&
            typeof item?.text === "string" &&
            typeof item?.isEditing === "boolean",
        )
      : [];
  } catch {
    return [];
  }
};

const writeStorage = (items: Todo[]) => {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const createTodo = (text: string): Todo | null => {
  const value = normalize(text);
  if (!value) return null;

  return {
    id: createId(),
    text: value,
    isEditing: false,
  };
};

export const loadTodos = (): Todo[] => readStorage();

export const saveTodos = (items: Todo[]) => {
  writeStorage(items);
};

export const addTodo = (items: Todo[], text: string) => {
  const todo = createTodo(text);
  if (!todo) return items;

  const next = [todo, ...items];
  saveTodos(next);
  return next;
};

export const updateTodo = (items: Todo[], id: string, text: string) => {
  const value = normalize(text);
  if (!value) return items;

  const next = items.map((item) =>
    item.id === id ? { ...item, text: value, isEditing: false } : item,
  );
  saveTodos(next);
  return next;
};

export const toggleTodoEditing = (items: Todo[], id: string, isEditing: boolean) => {
  const next = items.map((item) =>
    item.id === id ? { ...item, isEditing } : { ...item, isEditing: false },
  );
  saveTodos(next);
  return next;
};

export const removeTodo = (items: Todo[], id: string) => {
  const next = items.filter((item) => item.id !== id);
  saveTodos(next);
  return next;
};

export const syncTodos = (items: Todo[]) => {
  saveTodos(items);
};
