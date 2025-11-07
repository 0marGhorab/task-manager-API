# 📝 Task Manager API

A simple REST API built with **Node.js** and **Express.js** to practice CRUD operations, middleware, and file handling with the `fs` module.

---

## ⚙️ Features

- Create, Read, Update, and Delete (CRUD) tasks
- Filter tasks by status (`?status=pending|done|in-progress`)
- Application-level and custom middleware
- Error-handling middleware
- JSON file persistence (`data/tasks.json`)

---

## 📦 Installation & Setup

````bash
git clone <your-repo-url>
cd task-manager
npm install
npm run dev   # for development (with nodemon)
# or
npm start

🧭 API Endpoints
Method	Endpoint	Description
GET	/tasks	Get all tasks
GET	/tasks/:id	Get a single task by ID
POST	/tasks	Create a new task
PUT	/tasks/:id	Update a task by ID
DELETE	/tasks/:id	Delete a task by ID
GET	/tasks?status=done	Filter tasks by status

🗂 Folder Structure
task-manager/
├── server.js
├── routes/tasks.js
├── middleware/logger.js
├── utils/fileHandler.js
├── data/tasks.json
└── package.json

🪄 Scripts
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}

🧠 Technologies Used

Node.js

Express.js

fs module

Nodemon (for auto-restart during development)