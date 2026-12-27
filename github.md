repo: ant3869/mission-control
branch: main

## Last sync
date: 2026-12-04T04:45:49Z

### Updated in this project
- Color, radius and motion tokens from tailwind.config.js and src/index.css
- Badge/button glow recipes from Todos, Tasks and Inventory views
- Brand emblem (user-supplied) in assets/logo/, replaces public/icon.png
- UI kit: sidebar, top bar, To-Do, Tasks, Inventory

## Screen map
| Screen | Repo files |
|---|---|
| ui_kits/app/Shell.jsx | src/components/layout/Sidebar.tsx, src/components/layout/TopBar.tsx, src/components/layout/TabHub.tsx |
| ui_kits/app/TodoView.jsx | src/views/Todos.tsx |
| ui_kits/app/TasksView.jsx | src/views/Tasks.tsx |
| ui_kits/app/InventoryView.jsx | src/views/Inventory.tsx |
| tokens/*.css | tailwind.config.js, src/index.css |
