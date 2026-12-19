
import React, { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Placement');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load tasks from MongoDB
  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to load tasks');
      }

      setTasks(data.tasks);
    } catch (err) {
      setError('Unable to connect to the backend. Please check the server.');
    } finally {
      setLoading(false);
    }
  }

  // Add a new task
  async function addTask(event) {
    event.preventDefault();

    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError('Please enter a task name.');
      return;
    }

    try {
      setError('');

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: cleanTitle, category })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to add task');
      }

      setTasks(current => [data.task, ...current]);
      setTitle('');
    } catch (err) {
      setError(err.message);
    }
  }

  // Update task status
  async function updateStatus(id, status) {
    try {
      setError('');

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to update task');
      }

      setTasks(current =>
        current.map(task => task._id === id ? data.task : task)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  // Delete task
  async function deleteTask(id) {
    try {
      setError('');

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to delete task');
      }

      setTasks(current => current.filter(task => task._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const completed = tasks.filter(
    task => task.status === 'Completed'
  ).length;

  return (
    <main className="page">
      <header className="header">
        <div>
          <p className="eyebrow">STUDENT WORKSPACE</p>
          <h1>Task & Placement Tracker</h1>
          <p className="subtitle">
            Organise your learning, assessments and placement activities.
          </p>
        </div>
        <span className="header-icon" aria-hidden="true">✓</span>
      </header>

      <section className="stats" aria-label="Task summary">
        <article className="stat-card">
          <span>Total tasks</span>
          <strong>{tasks.length}</strong>
        </article>
        <article className="stat-card">
          <span>Completed</span>
          <strong>{completed}</strong>
        </article>
        <article className="stat-card">
          <span>Remaining</span>
          <strong>{tasks.length - completed}</strong>
        </article>
      </section>

      <section className="panel">
        <h2>Add a task</h2>

        <form className="task-form" onSubmit={addTask}>
          <label>
            Task name
            <input
              value={title}
              onChange={event => setTitle(event.target.value)}
              placeholder="e.g. Prepare for technical interview"
              maxLength="100"
            />
          </label>

          <label>
            Category
            <select
              value={category}
              onChange={event => setCategory(event.target.value)}
            >
              <option>Placement</option>
              <option>Learning</option>
              <option>Assessment</option>
              <option>Personal</option>
            </select>
          </label>

          <button type="submit">Add task</button>
        </form>

        {error && <p className="error">{error}</p>}
      </section>

      <section className="panel">
        <div className="section-heading">
          <h2>My tasks</h2>
          <span>{tasks.length} items</span>
        </div>

        {loading ? (
          <p>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="empty">No tasks yet. Add your first task above.</p>
        ) : (
          <ul className="task-list">
            {tasks.map(task => (
              <li className="task" key={task._id}>
                <div className="task-info">
                  <strong>{task.title}</strong>
                  <span>{task.category}</span>
                </div>

                <select
                  aria-label={`Status for ${task.title}`}
                  value={task.status}
                  onChange={event =>
                    updateStatus(task._id, event.target.value)
                  }
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>

                <button
                  className="delete"
                  type="button"
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer>
        Student Task & Placement Tracker • Powered by MongoDB
      </footer>
    </main>
  );
}
