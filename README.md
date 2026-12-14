# Todo List

A task management application built with vanilla JavaScript. The application allows users to organize tasks, manage projects, and keep track of their daily activities.

**[Live Demo](https://huiyun-miao.github.io/todo-list/)**

## Features

- **Task Management:** Create, edit, and delete tasks.
- **Project Organization:** Organize tasks into different projects.
- **Multiple Views:** Navigate between Inbox, Today, and individual project views.
- **Task Details:** Manage task information, including titles, descriptions, due dates, and priorities.
- **Data Persistence:** Save tasks and projects using localStorage, keeping data available across browser sessions.
- **Dynamic Interface:** Update the interface dynamically as tasks and projects are created, modified, or deleted.

## Built With

- HTML5
- CSS3
- JavaScript (ES6+)
- [date-fns](https://date-fns.org/)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API)
- Webpack

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/huiyun-miao/todo-list.git
   ```

2. Navigate to the project directory:

   ```bash
   cd todo-list
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

### Local Development

Start the development server:

```bash
npm run dev
```

### Production Build

To generate an optimized production build in the `dist` directory:

```bash
npm run build
```

### Deployment

This project uses GitHub Pages to host the production build from the `gh-pages` branch.

The deployment process uses Git subtree to publish the contents of the `dist` directory.

**First-time setup:**

Create the deployment branch:

```bash
git branch gh-pages
```

**Deploying or updating the project:**

1. Make sure all your changes are committed to the `main` branch.

2. Switch to the deployment branch and merge the latest changes:

   ```bash
   git checkout gh-pages
   git merge main --no-edit
   ```

3. Build the production version:

   ```bash
   npm run build
   ```

4. Add and commit the generated `dist` directory:

   ```bash
   git add dist -f
   git commit -m "Deployment commit"
   ```

5. Publish the build to GitHub Pages:

   ```bash
   npm run deploy
   ```

6. Return to the main branch:

   ```bash
   git checkout main
   ```

**GitHub Pages configuration:**

In your GitHub repository settings, navigate to **Settings → Pages** and set the deployment source to the `gh-pages` branch and the root (`/`) directory.

## What I Learned

- **Modular JavaScript:** Organizing application logic into separate modules with clear responsibilities.
- **Object-Oriented Design:** Structuring tasks and projects as objects and managing their relationships.
- **DOM Manipulation:** Dynamically rendering and updating the user interface.
- **Application Architecture:** Separating data management, business logic, and UI rendering.
- **Event Handling:** Implementing user interactions and managing application state.
- **Data Persistence:** Using localStorage to store and retrieve application data across browser sessions.
- **Date Handling:** Working with dates and formatting using date-fns.

## Acknowledgements

This project was completed as part of [The Odin Project – Todo List](https://www.theodinproject.com/lessons/node-path-javascript-todo-list).
