import { useState } from "react";
import { validateTaskName } from "../utils/validateTaskName";

function Form(props) {
  const [name, setName] = useState("");
  const [error, setError] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const validationError = validateTaskName(name, props.existingNames);
    if (validationError) {
      setError(validationError);
      return;
    }
    props.addTask(name.trim());
    setName("");
    setError(null);
  }

  function handleChange(event) {
    setName(event.target.value);
    if (error) {
      setError(null);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="label-wrapper">
        <label htmlFor="new-todo-input" className="label__lg">
          What needs to be done?
        </label>
      </h2>

      <input
        type="text"
        id="new-todo-input"
        className={`input input__lg${error ? " input-error" : ""}`}
        name="text"
        autoComplete="off"
        value={name}
        onChange={handleChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "new-todo-error" : undefined}
      />
      {error && (
        <p id="new-todo-error" className="error-message" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn__primary btn__lg">
        Add
      </button>
    </form>
  );
}

export default Form;
