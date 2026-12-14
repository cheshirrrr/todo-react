function FilterButton(props) {
  return (
    <button
      type="button"
      className="btn toggle-btn"
      aria-pressed={props.isPressed}
      onClick={() => props.setFilter(props.name)}
    >
      <span className="visually-hidden">Show </span>
      <span>{props.name}</span>
      {typeof props.count === "number" && (
        <span className="filter-count"> ({props.count})</span>
      )}
      <span className="visually-hidden"> tasks</span>
    </button>
  );
}

export default FilterButton;
