import { ChangeEvent, FormEvent } from "react";
import Form from "../components/Form";

type EditTaskProps = {
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  newTask: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export default function EditTask({ handleSubmit, newTask, onChange }: EditTaskProps) {
  return (
    <>
      <Form
        onSubmit={handleSubmit}
        value={newTask}
        placeholderText={"Ajouter une tâche..."}
        onChange={onChange}
        buttonText={"OK"}
      />
    </>
  );
}