# Student Task & Placement Tracker

## Project Overview

Student Task & Placement Tracker is a MERN stack web application designed to help students organise their learning activities, placement preparation, assessments and personal tasks.

Users can add tasks, view tasks, update their status and delete tasks through a simple dashboard.

## Technologies Used

- **MongoDB** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend library
- **Node.js** – JavaScript runtime
- **CSS** – User interface styling
- **Vite** – Frontend development server

## Features

- Add new tasks.
- View all saved tasks.
- Categorise tasks into Placement, Learning, Assessment and Personal.
- Update task status.
- Delete tasks.
- Validate task titles and categories.
- Store tasks in MongoDB.
- Display task summary statistics.
- Handle API errors.

## Project Structure

```text
student-placement-tracker/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd student-placement-tracker
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Never share your actual MongoDB password or upload your `.env` file.

### 4. Start the backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Fetch all tasks |
| POST | /api/tasks | Create a task |
| PATCH | /api/tasks/:id | Update task status |
| DELETE | /api/tasks/:id | Delete a task |

## Testing

The following backend operations were tested:

- MongoDB connection.
- Create task.
- Retrieve tasks.
- Update task status.
- Delete task.
- Invalid category validation.

## Author

Developed as a MERN Stack Software Developer Internship Assessment Project.d
