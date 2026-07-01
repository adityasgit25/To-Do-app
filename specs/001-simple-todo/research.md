# Research: Simple Todo App

## Decision 1: Use Next.js App Router with TypeScript `.tsx`
- Decision: Build the feature with the App Router and keep UI files in `.tsx`.
- Rationale: This aligns with the constitution, keeps route structure predictable, and
  preserves type safety across the UI.
- Alternatives considered: Pages Router, mixed `.jsx` and `.tsx` files.

## Decision 2: Keep todo data session-only
- Decision: Store todos only for the current session and reset them on refresh or reopen.
- Rationale: This matches the current feature scope, avoids backend complexity, and fits the
  minimal personal todo use case.
- Alternatives considered: Persistent browser storage, backend persistence.

## Decision 3: Use a small shared client-side state layer
- Decision: Centralize todo operations in a small shared store/helper rather than spreading
  state logic across multiple components.
- Rationale: This keeps add, edit, and delete behavior consistent and easier to maintain.
- Alternatives considered: Fully local component state per form, server-side persistence.

## Decision 4: Keep the UI intentionally minimal
- Decision: Present a single-page list with simple add, edit, and delete actions.
- Rationale: The feature request explicitly calls for a very minimal interface and the
  product goal is simple list management, not a full productivity suite.
- Alternatives considered: Filters, priorities, due dates, drag-and-drop ordering.
