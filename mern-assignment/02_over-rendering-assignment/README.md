# Over-Rendering Assignment - React

## Problem
Parent component has a search bar. Every keystroke updates state and causes the entire ItemList to re-render, even if items have not changed. This is inefficient.

## Solution
- Use React.memo to prevent unnecessary re-renders when props don’t change.
- Use useCallback for functions passed as props.
- Optionally use useMemo for derived data like filtered items.

## How to Run
1. npm install
2. npm start

---

> **Note:**  
> The solution provided here is based on React's official documentation, hooks, and performance optimization patterns.  
> No Large Language Models (LLMs) or AI tools have been used for solving this problem.  
> The answer reflects my own understanding and creative approach to the given task.
