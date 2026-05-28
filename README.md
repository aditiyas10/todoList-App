# Frontend Mentor - Todo List App

This is a custom Todo List App project inspired by real-world task management applications. This project was built to practice JavaScript DOM manipulation, form handling, dynamic rendering, and state management using Vanilla JavaScript.

## Table of contents

- [Overview](#overview)
  - [Features](#features)
  - [Screenshot](#screenshot)
  - [Links](#links)

- [My process](#my-process)
  - [Built with](#built-with)
  - [Application Features](#application-features)

- [Author](#author)

---

# Overview

## Features

Users can:

- Add new tasks
- Edit existing tasks
- Delete tasks with confirmation modal
- Set task categories
- Choose task priority
- Add multiple tags
- Toggle task options (urgent / notification)
- Set due dates
- See dynamic task counts
- View empty-state UI when no tasks exist
- Scroll through task lists smoothly
- Interact with responsive UI components

---

## Screenshot

![](./screenshot.png)

---

## Links

- Repository URL: [repository URL here](https://github.com/)
- Live Site URL: [live site URL here](https://your-live-site-url.com)

---

# My process

## Built with

- Tailwind CSS
- Vanilla JavaScript

---

## Application Features

### Dynamic Task Rendering

Tasks are rendered dynamically using JavaScript template literals.

```js
function renderTodo(dataForm) {
  todoList.insertAdjacentHTML("beforeend", createTaskCard(dataForm));
}
```

### Event Delegation

Instead of attaching listeners to every button manually, event delegation is used for better scalability.

```js
todoList.addEventListener("click", (event) => {
  if (event.target.classList.contains("hapus-tugas")) {
    // delete task
  }
});
```

### Reusable Helper Functions

The project uses reusable helper functions to improve readability and maintainability.

```js
function prioritasColor(prioritas) {
  const prioritasColor = {
    rendah: "bg-green-100 text-green-800",
    sedang: "bg-yellow-100 text-yellow-800",
    tinggi: "bg-red-100 text-red-800",
  };

  return prioritasColor[prioritas];
}
```

### State Management

Application state is managed manually using arrays and identifiers.

```js
let todoData = [];
let editingTaskId = null;
let deletingTaskId = null;
```

---

# Author

- GitHub - [aditiyas10](https://github.com/aditiyas10)
# todoList-App
