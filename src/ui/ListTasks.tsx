import Task from "../components/Task";
import { Task as TaskType } from "../App";

type ListTasksProps = {
  tasks: TaskType[];
  handleDelete: (id: number) => void;
};

export default function ListTasks({ handleDelete, tasks }: ListTasksProps) {
  return (
    <>
      <h1>Liste des tâches</h1>
      <ul>
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            handleDelete={handleDelete}
          />
        ))}
      </ul>
    </>
  );
}