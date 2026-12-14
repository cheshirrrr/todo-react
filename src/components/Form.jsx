import { useState } from "react";
import { DEFAULT_PRIORITY, PRIORITY_LABELS } from "../utils/priorities";

function Form(props) {
  const [name, setName] = useState("");
  const [priority, setPriority] = useState(DEFAULT_PRIORITY);

  // NOTE: As written, this function has a bug: it doesn't prevent the user
  // from submitting an empty form. This is left as an exercise for developers
  // working through MDN's React tutorial.
  function handleSubmit(event) {
    event.preventDefault();
    props.addTask(name, priority);
    setName("");
    setPriority(DEFAULT_PRIORITY);
  }

  function handleChange(event) {
    setName(event.target.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="label-wrapper">
        <label htmlFor="new-todo-input" className="label__lg">
          What needs to be done?
        </label>
      </h2>

      <input
        type="text"
        id="new-todo-input"
        className="input input__lg"
        name="text"
        autoComplete="off"
        value={name}
        onChange={handleChange}
      />
      <div className="priority-field">
        <label htmlFor="new-todo-priority" className="priority-label">
          Priority
        </label>
        <select
          id="new-todo-priority"
          className="priority-select"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn btn__primary btn__lg">
        Add
      </button>
    </form>
  );
}

export default Form;
