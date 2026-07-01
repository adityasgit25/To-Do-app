---

description: "Task list for Simple Todo App"
---

# Tasks: Simple Todo App

**Input**: Design documents from `/specs/001-simple-todo/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Tests are not explicitly requested in the feature specification, so this task list
focuses on implementation and validation tasks.

**Organization**: Tasks are grouped by user story so each story can be implemented and verified
independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Next.js app**: `app/`, `components/`, `lib/`, `tests/`
- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume a Next.js app structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create the Next.js app structure in `app/` with `app/page.tsx` and `app/layout.tsx`
- [x] T002 Create the shared component and helper folders in `components/` and `lib/`
- [x] T003 [P] Define shared todo types in `lib/todo-types.ts`
- [x] T004 [P] Define the session-only todo store/helper in `lib/todo-store.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core structure that must exist before any user story work begins

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Set up the base page shell and minimal app layout in `app/layout.tsx`
- [x] T006 Set up the main page entry point to load todo UI in `app/page.tsx`
- [x] T007 [P] Prepare shared minimal styling or layout primitives for the todo screen in `components/`
- [x] T008 [P] Wire the session-only state handling so todos reset on refresh or reopen in `lib/todo-store.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Manage Todos (Priority: P1) 🎯 MVP

**Goal**: Users can create, edit, and delete todo items from the list.

**Independent Test**: Add a todo, update its text, and delete it from the same screen without
using any other feature.

### Implementation for User Story 1

- [x] T009 [P] [US1] Build the todo input form for creating items in `components/todo-form.tsx`
- [x] T010 [P] [US1] Build the editable todo row component in `components/todo-item.tsx`
- [x] T011 [US1] Build the todo list container and wire add/edit/delete actions in `components/todo-list.tsx`
- [x] T012 [US1] Connect the page to the todo store so create, edit, and delete actions update the list in `app/page.tsx`
- [x] T013 [US1] Enforce whitespace validation and clear edit/save behavior in `lib/todo-store.ts`

**Checkpoint**: User Story 1 should now be fully functional and testable on its own

---

## Phase 4: User Story 2 - Review Current Todos (Priority: P2)

**Goal**: Users can quickly see the current todo list state at a glance.

**Independent Test**: Open the app and confirm the full current list or the empty state is
visible immediately.

### Implementation for User Story 2

- [x] T014 [P] [US2] Render the current todo list in a clear single-column layout in `components/todo-list.tsx`
- [x] T015 [US2] Add the empty-state message for when no todos exist in `components/todo-list.tsx`
- [x] T016 [US2] Ensure the page loads directly into the current list view in `app/page.tsx`

**Checkpoint**: User Stories 1 and 2 should both work independently

---

## Phase 5: User Story 3 - Simple Input Flow (Priority: P3)

**Goal**: Users can understand the minimal interface without extra guidance.

**Independent Test**: Open the app and identify the add, edit, and delete controls without
training or additional explanation.

### Implementation for User Story 3

- [x] T017 [P] [US3] Refine the form and action labels for clarity in `components/todo-form.tsx`
- [x] T018 [P] [US3] Refine the edit and delete controls for clarity in `components/todo-item.tsx`
- [x] T019 [US3] Adjust the page layout and spacing so the interface stays uncluttered in `app/page.tsx`
- [x] T020 [US3] Verify the layout remains usable on smaller screens and keep the structure minimal in `components/`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T021 [P] Confirm all React UI files use `.tsx` across `app/` and `components/`
- [x] T022 [P] Review the todo store and components for folder-boundary compliance in `lib/` and `components/`
- [x] T023 Validate the feature against `specs/001-simple-todo/quickstart.md`
- [x] T024 Clean up any small consistency issues in `components/` and `lib/`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - blocks all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel if desired
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational phase - no dependency on other stories
- **User Story 2 (P2)**: Can start after Foundational phase - builds on the same list view but remains independently testable
- **User Story 3 (P3)**: Can start after Foundational phase - improves the same UI without changing the core workflow

### Within Each User Story

- Build shared types and store behavior before wiring the UI
- Create the core interaction components before polishing layout
- Keep create, edit, and delete flows working together in the same list
- Validate each story independently before moving to the next one

### Parallel Opportunities

- Setup tasks marked [P] can run in parallel
- Foundational tasks marked [P] can run in parallel
- User Story 1 component tasks marked [P] can run in parallel
- User Story 2 and 3 refinement tasks marked [P] can run in parallel
- Multiple stories can be worked on in parallel once the foundation is complete

---

## Parallel Example: User Story 1

```text
Task: "Build the todo input form for creating items in components/todo-form.tsx"
Task: "Build the editable todo row component in components/todo-item.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Stop and validate the create/edit/delete flow independently

### Incremental Delivery

1. Complete Setup + Foundational
2. Deliver User Story 1 as the MVP
3. Add User Story 2 for the list review experience
4. Add User Story 3 to polish the minimal interface
5. Validate after each increment so the app stays shippable

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup and Foundational together
2. Once the base is ready:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Merge increments only after each story is independently usable

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Avoid vague tasks, same-file conflicts, and cross-story dependencies that break independence
