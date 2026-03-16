import { useState, ChangeEvent, FormEvent } from "react";
import ListTasks from "./ui/ListTasks";
import EditTask from "./ui/EditTask";

/* TYPE D'UNE TÂCHE */
export type Task = {
  id: number;
  value: string;
};

export default function App() {

  // STATE
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, value: "dormir" },
    { id: 2, value: "manger" },
    { id: 3, value: "boire" }
  ]);

  const [newTask, setNewTask] = useState<string>("");

  // COMPORTEMENTS

  const handleDelete = (id: number): void => {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setNewTask(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    // éviter les valeurs vides
    const value = newTask.trim();
    if (!value) return;

    const newTaskObject: Task = {
      id: Date.now(),
      value: value
    };

    const tasksCopy: Task[] = [...tasks, newTaskObject];

    setTasks(tasksCopy);
    setNewTask("");
  };

  // AFFICHAGE
  return (
    <>
      <ListTasks handleDelete={handleDelete} tasks={tasks} />
      <EditTask
        handleSubmit={handleSubmit}
        newTask={newTask}
        onChange={handleChange}
      />
    </>
  );
}