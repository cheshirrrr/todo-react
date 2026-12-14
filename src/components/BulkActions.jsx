function BulkActions({
  totalCount,
  completedCount,
  onToggleAll,
  onClearCompleted,
}) {
  const allCompleted = totalCount > 0 && completedCount === totalCount;

  return (
    <div className="bulk-actions btn-group stack-exception">
      <button
        type="button"
        className="btn"
        onClick={onToggleAll}
        disabled={totalCount === 0}
      >
        {allCompleted ? "Mark all active" : "Mark all completed"}
      </button>
      <button
        type="button"
        className="btn btn__danger"
        onClick={onClearCompleted}
        disabled={completedCount === 0}
      >
        Clear completed ({completedCount})
      </button>
    </div>
  );
}

export default BulkActions;
