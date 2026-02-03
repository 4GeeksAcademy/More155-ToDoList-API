import { useEffect, useState } from "react";

const API = "https://playground.4geeks.com/todo";
const USERNAME = "morena";

// User Operations: POST user by username, DELETE user by username, GET user by username, GET users

function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

    useEffect(() => {
    // We create the user by POST method - Create User by username
    createUser()
      .finally(() => {
        // We read the user info by GET method - Read User by username
        getUser();
        // We get all users info by GET method - Read Users by username
        getUsers();
      });
  }, []);

  function createUser() {
    return fetch(`${API}/users/${USERNAME}`, {
      method: "POST"
    }).catch(err => console.log(err));
  }

  function getUser() {
    return fetch(`${API}/users/${USERNAME}`)
      .then(res => res.json())
      .then(data => setTasks(data.todos))
      .catch(err => console.log(err));
  }
  
  // needs a UseState in order to work :/ rn is only just one user 
  function getUsers() {
    return fetch(`${API}/users`)
      .then(res => res.json())
      .then(data => setUsers(data.users))
      .catch(err => console.log(err));
  }

  // DELETE user by username (not on the UI), we only have one user so not necessary for now
  function deleteUser() {
    return fetch(`${API}/users/${USERNAME}`, {
      method: "DELETE"
    })
      .then(() => setTasks([]))
      .catch(err => console.log(err));
  }

  // Todo Operations: POST todos by username, PUT todos by id, DELETE todos by id

  function AddTask() {
    if (!newTask.trim()) return;

    // add task by POST method - Create User Todo by username
    fetch(`${API}/todos/${USERNAME}`, {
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
    // update the task using PUT method - Update User Todo by Id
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
    // delete task using DELETE method - Delete Users Todo by Id
    fetch(`${API}/todos/${id}`, { method: "DELETE" })
      .then(() => setTasks(tasks.filter(t => t.id !== id)))
      .catch(err => console.log(err));
  }

  return (
    <div className="container">
      <input
        className="inputAdd"
        type="text"
        placeholder="What needs to be done?"
        value={newTask}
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

      <div className="items-left">
        {tasks.length} items left
      </div>
    </div>
  );
}

export default ToDoList;

// add a res status and catch err

