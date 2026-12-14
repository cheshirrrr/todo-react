export const DEFAULT_PRIORITY = "medium";

export const PRIORITY_RANK = {
  high: 0,
  medium: 1,
  low: 2,
};

export const PRIORITY_LABELS = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

export function getTaskPriority(task) {
  if (task.priority && Object.prototype.hasOwnProperty.call(PRIORITY_RANK, task.priority)) {
    return task.priority;
  }
  return DEFAULT_PRIORITY;
}

export function sortTasksByPriority(tasks) {
  return [...tasks].sort(
    (a, b) => PRIORITY_RANK[getTaskPriority(a)] - PRIORITY_RANK[getTaskPriority(b)]
  );
}
