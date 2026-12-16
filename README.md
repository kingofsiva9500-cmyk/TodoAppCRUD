# ✅ TodoAppCRUD

A React + Vite Todo application (`todo-one-workspace` / `todoapp`) supporting full **CRUD** (Create, Read, Update, Delete) operations, inline task editing, status updates, and status filtering.

## ✨ Features

* ➕ **Create Todos:** Add new tasks with a **Todo Name** and **Todo Description** via [`Header.jsx`](https://github.com/kingofsiva9500-cmyk/TodoAppCRUD/commit/a2efccf1067228f52538a6e64d1a913bfe542e37#diff-a5072d8d56ce2b9e30115ef636f4326093a31a96dad7430b909e51ced13fcfaa) (defaulting status to `"Not Completed"`).
* 📋 **View & Filter Todos:** Browse tasks in [`Main.jsx`](https://github.com/kingofsiva9500-cmyk/TodoAppCRUD/commit/a2efccf1067228f52538a6e64d1a913bfe542e37#diff-8c385600aa25861ab98b3cd5ac4ef5025ec895fca509a47e69a3740caf3612db) with a status filter (`All`, `Completed`, `Not Completed`) and a welcome prompt when no todos match.
* ✏️ **Edit & Update Status:** Toggle status (`All`, `Completed`, `Not Completed`) or edit a todo's name and description inline inside [`TodoCard.jsx`](https://github.com/kingofsiva9500-cmyk/TodoAppCRUD/commit/a2efccf1067228f52538a6e64d1a913bfe542e37#diff-41c997cfeae50a3d8905184ff0c5b13efadedeef6b97c5c2d3378513f2828630).
* 🗑️ **Delete Todos:** Remove tasks directly from any card.
* 🎨 **Custom Styling:** Styled with [`App.css`](https://github.com/kingofsiva9500-cmyk/TodoAppCRUD/commit/a2efccf1067228f52538a6e64d1a913bfe542e37#diff-1f0a162931c0c3d48303231f6cc06a7e2caec99666d410327681732550e7a511) and [`index.css`](https://github.com/kingofsiva9500-cmyk/TodoAppCRUD/commit/a2efccf1067228f52538a6e64d1a913bfe542e37#diff-338be5c8f518b647075d1aa5cb94948a4c6c34ba1818e9f01d581df7e3c92f6c) using [React](https://react.dev/) (`19.3.1`), [Vite](https://vite.dev/) (`8.3.6`), and [ESLint](https://eslint.org/).


## 🛠️ Tech Stack

* **Frontend Framework:** [React](https://react.dev/) (`^19.3.1`) with `useState`
* **Build Tool / Dev Server:** [Vite](https://vite.dev/) (`^8.3.6`) & `@vitejs/plugin-react`
* **Code Quality:** [ESLint](https://eslint.org/) (`eslint.config.js`)
* **Styling:** CSS (`App.css`, `index.css`)


## 📁 Project Structure

```text
TodoAppCRUD/
├── package.json              # Root workspace scripts (dev, build, lint, preview)
└── TodoApp/
    ├── index.html            # Entry HTML ("todoapp")
    ├── package.json          # TodoApp dependencies and Vite scripts
    ├── eslint.config.js      # ESLint flat config for React + Vite
    ├── vite.config.js        # Vite configuration
    └── src/
        ├── App.jsx           # Main CRUD state, filtering, and handlers
        ├── App.css           # Layout, form, and todo card styles
        ├── main.jsx          # React root entry point
        ├── index.css         # Base stylesheet
        └── components/
            ├── Header.jsx    # Add todo inputs and submit button
            ├── Main.jsx      # Status filter dropdown and todo list container
            └── TodoCard.jsx  # Individual todo display, inline edit, status & delete controls
