import { useState } from 'react';

function ToDoList() {
  const [tasks, setTasks] = useState(["Make the bed", "Wash my hands","Eat", "Walk the dog"]);
  const [newTask, setNewTask] = useState("");

  function HandleInputChange(event){
    setNewTask(event.target.value)
  }

  function AddTask(){
    if (newTask.trim () !== ""){
    setTasks(t => [...t, newTask])
    setNewTask("")
    }
  }

  function DeleteTask(index){
    const updatedTasks = tasks.filter((_, i) => i !== index)
    setTasks(updatedTasks)
  }

  return (
    <div className='container'>
      <input className='inputAdd'
        type="text"
        placeholder="What needs to be done?"
        value={newTask}
        onChange= {HandleInputChange}
        onKeyDown={e => e.key === 'Enter' && AddTask()}
      />

    <ol className='no-num'>
        {tasks.map((task, index) =>
        <li key={index}>
          <span className='text'>{task}</span>
          <button className='delete-btn'
          onClick={() => DeleteTask(index)}>
            x
          </button>

        </li>)}
    </ol>
    
      <div className="items-left">
        {tasks.length} items left
      </div>

    </div>
  );
}

export default ToDoList