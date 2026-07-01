# Simple Todo App

Minimal todo application built with Next.js and TypeScript.

## What It Does

- Create new todo items
- Edit existing todo items
- Delete todo items
- Keep the UI intentionally minimal
- Store todo data only for the current browser session

## Tech Stack

- Next.js App Router
- TypeScript
- React
- Session storage for temporary todo state

## Project Structure

- `app/` - Next.js routes, layout, and global styles
- `components/` - Reusable UI components for the todo experience
- `lib/` - Shared todo types and session state helpers
- `specs/` - Spec-kit feature specs, plans, research, tasks, and quickstart docs

## Running the App

Install dependencies first:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Start the production build:

```bash
npm run start
```

## Spec-Kit Workflow

This repo was initialized with Spec Kit. The main commands you have used are:

### `specify init`

Initializes a Spec Kit project structure.

Example:

```bash
uvx --from git+https://github.com/github/spec-kit.git specify init my-new-project
```

What it does:

- Creates the `.specify/` project structure
- Sets up templates, workflows, and supporting files
- Prepares the repo for feature-driven Spec Kit commands

### `speckit-specify`

Creates a feature specification from a plain-language feature request.

What it does:

- Creates `specs/<feature>/spec.md`
- Writes a checklist for spec quality
- Captures user stories, requirements, assumptions, and success criteria

### `speckit-clarify`

Refines the spec by asking targeted questions about missing or ambiguous details.

What it does:

- Identifies unclear scope, behavior, and edge cases
- Records clarifications directly in the feature spec
- Updates the spec quality checklist

### `speckit-plan`

Generates the implementation plan for the feature.

What it does:

- Creates `plan.md`
- Produces `research.md`
- Produces `data-model.md`
- Produces `quickstart.md`
- Prepares a `contracts/` folder if needed

### `speckit-tasks`

Breaks the plan into executable implementation tasks.

What it does:

- Creates `tasks.md`
- Organizes work by user story
- Adds setup, foundational, story, and polish phases
- Marks parallel work with `[P]`

### `speckit-analyze`

Checks the spec, plan, and tasks for consistency.

What it does:

- Finds gaps between artifacts
- Detects duplication, ambiguity, and coverage issues
- Reports alignment problems before implementation

### `speckit-implement`

Executes the planned tasks.

What it does:

- Reads `tasks.md`
- Implements the feature phase by phase
- Updates completed tasks as work is finished

## Feature Docs

- [Specification](specs/001-simple-todo/spec.md)
- [Plan](specs/001-simple-todo/plan.md)
- [Research](specs/001-simple-todo/research.md)
- [Data Model](specs/001-simple-todo/data-model.md)
- [Quickstart](specs/001-simple-todo/quickstart.md)
- [Tasks](specs/001-simple-todo/tasks.md)

## Notes

- Todo data is session-only in this version.
- Refreshing or reopening the page resets the list.
