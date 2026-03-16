import { Task as TaskType } from "../App";

type TaskProps = {
  task: TaskType;
  handleDelete: (id: number) => void;
};

export default function Task({ task, handleDelete }: TaskProps) {
  return (
    <li>
      {task.value}
      <button onClick={() => handleDelete(task.id)}>X</button>
    </li>
  );
}