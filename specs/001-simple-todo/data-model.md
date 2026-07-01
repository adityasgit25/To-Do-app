# Data Model: Simple Todo App

## Todo Item

Represents a single item in the user's current list.

### Fields

- `id`: Unique identifier for stable editing and deletion.
- `text`: The todo text shown to the user.
- `isEditing`: Whether the item is currently in edit mode.

### Validation Rules

- `text` MUST contain non-whitespace characters.
- `text` SHOULD remain short and readable in the list view.
- `id` MUST remain stable for the life of the item within the session.

### State Transitions

- `new` -> `active` when created and added to the list.
- `active` -> `editing` when the user chooses to modify the item.
- `editing` -> `active` when the user saves changes.
- `active` -> `removed` when the user deletes the item.

## Todo List

Represents the collection of current todo items displayed on the page.

### Behavior

- The list may contain zero or more items.
- The list is reset when the page is refreshed or reopened.
- Each item should be independently editable and removable.

### Relationships

- A todo list contains many todo items.
- A todo item belongs to one current session's list only.
