import Form from "../components/Form";

export default function EditTask({handleSubmit, newTask, onChange}){
  return (
    <>
        <Form 
            onSubmit = {handleSubmit}
            value = {newTask}
            placeholderText= {"Ajouter une tâche..."}
            onChange = {onChange}
            buttonText= {"OK"}
        />
    </>
  )
}