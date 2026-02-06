import { useEffect, useState } from "react";

const API = "https://playground.4geeks.com/todo";

function ToDoList() {

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const [username, setUsername] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    if (!currentUser) return;

    createUser(currentUser)
      .finally(() => {
        getUser(currentUser);
      });
  }, [currentUser]);

  
  function createUser(user) {
    return fetch(`${API}/users/${user}`, {
      method: "POST"
    }).catch(err => console.log(err));
  }

  function getUser(user) {
    return fetch(`${API}/users/${user}`)
      .then(res => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      })
      .then(data => setTasks(data.todos || []))
      .catch(() => setTasks([]));
  }

  function deleteUser() {
    if (!currentUser) return;

    return fetch(`${API}/users/${currentUser}`, {
      method: "DELETE"
    })
      .then(() => {
        setTasks([]);
        setCurrentUser(null);
      })
      .catch(err => console.log(err));
  }

  // todo operations

  function AddTask() {
    if (!newTask.trim() || !currentUser) return;

    fetch(`${API}/todos/${currentUser}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: newTask,
        is_done: false
      })
    })
      .then(res => res.json())
      .then(task => {
        setTasks([...tasks, task]);
        setNewTask("");
      })
      .catch(err => console.log(err));
  }

  function UpdateTask(task) {
    fetch(`${API}/todos/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: task.label,
        is_done: !task.is_done
      })
    })
      .then(res => res.json())
      .then(updated =>
        setTasks(tasks.map(t => (t.id === updated.id ? updated : t)))
      )
      .catch(err => console.log(err));
  }

  function DeleteTask(id) {
    fetch(`${API}/todos/${id}`, {
      method: "DELETE"
    })
      .then(() => setTasks(tasks.filter(t => t.id !== id)))
      .catch(err => console.log(err));
  }

  return (
    <div className="container">
      <div className="user-controls">
        <input className="user-input"
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter" && username.trim()) {
              setCurrentUser(username.trim());
            }
          }}
        />
          <button className="load-user"
          onClick={() => {
            if (username.trim()) {
              setCurrentUser(username.trim());
            }
          }}
        >
          Load user
        </button>

        {currentUser && (
          <button className="delete-user" onClick={deleteUser}>
            Delete user
          </button>
        )}
      </div>

      <input
        className="inputAdd"
        type="text"
        placeholder={
          currentUser
            ? "What needs to be done?"
            : "Load a user to start"
        }
        value={newTask}
        disabled={!currentUser}
        onChange={e => setNewTask(e.target.value)}
        onKeyDown={e => e.key === "Enter" && AddTask()}
      />

      <ol className="no-num">
        {tasks.map(t => (
          <li key={t.id}>
            <span onClick={() => UpdateTask(t)}>
              {t.label}
            </span>
            <button
              className="delete-btn"
              onClick={() => DeleteTask(t.id)}
            >
              x
            </button>
          </li>
        ))}
      </ol>

      {currentUser && (
        <div className="items-left">
          {tasks.length} items left — user: <strong>{currentUser}</strong>
        </div>
      )}
    </div>
  );
}

export default ToDoList;

