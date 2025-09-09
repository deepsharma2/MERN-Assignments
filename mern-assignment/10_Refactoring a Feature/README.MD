# Assignment 10 – Refactoring a Feature

## Problem
We have inherited a simple "To-Do List" React application.  
The code works, but the **entire frontend is written in a single 800-line component file**.  
We need to refactor it into a more **maintainable and scalable structure**.

---

## First 3 Practical Refactoring Steps

### 1. Break Down UI into Smaller Components
- Extract reusable parts of the UI into their own components, for example:
  - `<TodoInput />` → handles adding a new task.
  - `<TodoList />` → renders the list of tasks.
  - `<TodoItem />` → represents a single task with checkbox + delete/edit buttons.
- This reduces file size and makes each piece easier to test and maintain.

---

### 2. Separate State Management
- Move task-related logic (add, remove, toggle complete) into a **custom hook** (`useTodos`) or a context provider (`TodoContext`).  
- This keeps UI components focused only on rendering, not business logic.  
- Example:
  ```js
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
