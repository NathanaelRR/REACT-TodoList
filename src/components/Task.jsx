export default function Task({task, handleDelete}){
  return (
    <li 
      key={task.id}>
      {task.value}
      <button onClick={() => handleDelete(task.id)}>X</button>
    </li>
  );
}