# DevBoard

A frontend assignment project built with React and Vite. It covers four common frontend topics — todo management, API integration, performance optimization, and a basic dashboard layout — all wired together inside a single dashboard shell.

---

## Tasks Covered

### Task 1 — Advanced Todo App

A fully functional todo list with:

- Add, edit, and delete tasks
- Mark tasks as completed via checkbox
- Filter by All, Pending, or Completed
- Duplicate task detection
- Data persisted in localStorage so tasks survive a page refresh
- Split into sub-components: TodoInput, TodoFilter, TodoItem

### Task 2 — API Integration

Fetches data from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts) public API with:

- Loading spinner while data is being fetched
- Error state with a retry option
- Search bar that filters by post title and body
- Debounced input (400ms) to avoid excessive filtering on every keystroke
- Pagination — 8 posts per page with page number controls

### Task 3 — Performance Optimization

Renders a list of 1,200 items while keeping performance in check using:

- `React.memo` on each list row to prevent re-renders when props have not changed
- `useMemo` for the filtered item array so it only recomputes when the search or category changes
- `useCallback` for the highlight handler so child components get a stable function reference
- Category and text filtering controls

### Task 4 — Mini Dashboard

The shell that wraps everything:

- Fixed sidebar with navigation links and an active state indicator
- Header with the current page title, breadcrumb, and a user profile section
- Responsive layout — sidebar collapses on mobile with a toggle button and overlay
- Card-based content layout on the home overview page

---

## Project Structure

```
src/
  index.css         Global CSS variables and reset
  App.jsx           Entry point, mounts Dashboard
  Dashboard.jsx     Sidebar, header, and page routing
  Dashboard.css     Layout styles
  components.css    Shared component styles
  Home.jsx          Overview page (Task 4)
  TodoApp.jsx       Todo app (Task 1)
  PostsApp.jsx      Posts feed (Task 2)
  HeavyList.jsx     Performance list (Task 3)
```

---

## Tech Stack

- React 19
- Vite 7
- Vanilla CSS
- JSONPlaceholder API

---

## Running Locally

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.
