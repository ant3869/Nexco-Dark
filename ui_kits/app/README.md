# Example app (Mission Control) — UI kit
Click-through recreation of the desktop web app (React 18 + Tailwind in ant3869/mission-control).
- **Shell.jsx** — Sidebar (Work / Knowledge / Build / AI Ops, from src/components/layout/Sidebar.tsx), TopBar (recording dots, To-do ^T, Search ⌘K, Pause), HubTabs.
- **TodoView.jsx** — quick add, filter tabs, severity rows, research drawer (src/views/Todos.tsx).
- **TasksView.jsx** — status kanban, hover to move cards (src/views/Tasks.tsx).
- **InventoryView.jsx** — stats, agent banner, category chips, tinted category groups (src/views/Inventory.tsx).
Sidebar: To-Do and Inventory are live; other nav entries are inert. Approvals/Inbox tabs are placeholders.
