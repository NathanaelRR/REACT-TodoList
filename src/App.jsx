import { useState } from "react";
import ListTasks  from "./ui/ListTasks";
import EditTask from "./ui/EditTask";

export default function App() {
  //STATE
  const [tasks, setTasks] = useState([
        { id: 1, value: "dormir" },
        { id: 2, value: "manger" },
        { id: 3, value: "boire" }
    ]);

  const [newTask, setNewTask] = useState("");

  //COMPORTEMENTS
  const handleDelete = (id) => {
    const newTasks = tasks.filter(task => task.id !== id);
        setTasks(newTasks);
    };

  const handleChange = (e) => setNewTask(e.target.value)

  const handleSubmit = (e) => {
    e.preventDefault();

    //Pour éviter l'entrée d'une valeur vide
    const value = newTask.trim();
    if (!value) return;
    
    const newTaskObject = {
      id: Date.now(),
      value: newTask
    };

    const tasksCopy = [...tasks, newTaskObject];

    setTasks(tasksCopy);
    setNewTask("");
  };

  
  //AFFICHAGE
  return (
    <>
      <ListTasks handleDelete={handleDelete} tasks={tasks}/>
      <EditTask handleSubmit={handleSubmit} newTask={newTask} onChange={handleChange}/>
    </>
  )
}