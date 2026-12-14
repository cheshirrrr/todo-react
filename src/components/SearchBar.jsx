function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search-bar stack-exception">
      <label htmlFor="task-search-input" className="visually-hidden">
        Search tasks
      </label>
      <input
        id="task-search-input"
        type="search"
        className="input search-input"
        placeholder="Search tasks..."
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      {query && (
        <button
          type="button"
          className="btn search-clear"
          onClick={() => onQueryChange("")}
        >
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;
