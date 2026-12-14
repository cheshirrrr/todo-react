export function validateTaskName(name, existingNames = [], currentName = null) {
  const trimmed = name.trim();
  if (!trimmed) {
    return "Task name cannot be empty.";
  }

  const normalized = trimmed.toLowerCase();
  const normalizedCurrent = currentName ? currentName.trim().toLowerCase() : null;

  const isDuplicate = existingNames.some((existing) => {
    const normalizedExisting = existing.trim().toLowerCase();
    if (normalizedCurrent && normalizedExisting === normalizedCurrent) {
      return false;
    }
    return normalizedExisting === normalized;
  });

  if (isDuplicate) {
    return "A task with this name already exists.";
  }

  return null;
}
