<!--
Sync Impact Report
- Version change: unversioned template -> 1.0.0
- Modified principles: Template placeholders -> Next.js App Router First; Template placeholders -> TSX Everywhere;
  Template placeholders -> Explicit Folder Boundaries; Template placeholders -> Component-Logic Separation;
  Template placeholders -> Verify Before Merge
- Added sections: Project Structure Requirements; Development Workflow
- Removed sections: None
- Templates requiring updates: ✅ updated .specify/templates/plan-template.md; ✅ updated .specify/templates/spec-template.md;
  ✅ updated .specify/templates/tasks-template.md
- Follow-up TODOs: TODO(RATIFICATION_DATE): original adoption date is unknown
-->

# Simple To-Do App Constitution

## Core Principles

### I. Next.js App Router First
All user-facing features MUST be implemented as a Next.js application using the App Router.
Pages, layouts, loading states, and route handlers MUST follow Next.js conventions. New
feature work MUST fit the existing route structure instead of introducing a parallel
framework or ad hoc entry point.

This keeps routing, rendering, and deployment behavior predictable for the whole app.

### II. TSX Everywhere
All React components and UI-facing files MUST use `.tsx`. New component, page, layout, and
client-side feature files MUST be authored in TypeScript with explicit props and types.
Plain `.jsx` and untyped React code are not permitted.

Type coverage reduces ambiguity, improves refactoring safety, and keeps UI contracts explicit.

### III. Explicit Folder Boundaries
The repository MUST maintain a clear, conventional folder structure. App code, shared UI,
feature modules, utilities, and tests MUST live in purpose-specific directories with stable
names. New files MUST be placed where a teammate can predict them without searching through
miscellaneous folders.

This prevents the codebase from becoming difficult to navigate as the app grows.

### IV. Component-Logic Separation
UI components MUST stay focused on rendering and interaction. Business rules, data shaping,
and reusable helpers SHOULD be extracted into dedicated modules, hooks, or services rather
than embedded in page files. Server-only concerns MUST stay on the server side.

Separating concerns keeps components small, easier to test, and safer to reuse.

### V. Verify Before Merge
Any non-trivial change MUST be validated before it is considered complete. At minimum, this
means the relevant type checks and tests for the changed area MUST pass, and manual review
MUST confirm the feature still fits the app structure and Next.js conventions.

This guards against regressions in a codebase where routing and UI behavior are tightly coupled.

## Project Structure Requirements

- App Router files MUST live under `app/` or the repository's established Next.js equivalent.
- Shared components SHOULD live in a dedicated folder such as `components/`.
- Domain logic, helpers, and hooks SHOULD not be mixed into route files when they can be
  cleanly separated.
- Tests and feature documentation SHOULD use a parallel structure that mirrors the app
  organization.
- New directories MUST be intentional; avoid one-off folders that do not support a clear
  responsibility.

## Development Workflow

- New features MUST start from the existing Next.js route and component structure.
- Feature work SHOULD add or update the narrowest set of files needed to preserve locality.
- If a change would introduce a new pattern, the pattern MUST be consistent with the rest of
  the app and justified in the implementation notes.
- PRs and reviews MUST check for folder drift, accidental `.jsx` usage, and misplaced logic.
- When templates or specs conflict with this constitution, the constitution wins.

## Governance

This constitution is the highest-level project guidance for the repository. All specs, plans,
tasks, and implementation work MUST comply with it.

Amendments require an explicit update to this file plus a sync pass over dependent templates
and guidance docs. Minor clarifications use a PATCH version bump, new or expanded principles
use a MINOR bump, and backward-incompatible governance changes use a MAJOR bump.

Compliance review is part of normal implementation review. Reviewers MUST verify that new
work respects Next.js conventions, TSX usage, and folder structure requirements before merge.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date is unknown | **Last Amended**: 2026-07-01
