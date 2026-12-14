import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

const INITIAL_TASKS = [
  { id: "todo-0", name: "Eat", completed: true },
  { id: "todo-1", name: "Sleep", completed: false },
  { id: "todo-2", name: "Repeat", completed: false },
];

describe("Bulk task actions", () => {
  it("marks all tasks completed and switches button label to Mark all active", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    const toggleAllBtn = screen.getByRole("button", {
      name: /mark all completed/i,
    });
    await user.click(toggleAllBtn);

    const checkboxes = screen.getAllByRole("checkbox");
    checkboxes.forEach((checkbox) => {
      expect(checkbox).toBeChecked();
    });

    expect(
      screen.getByRole("button", { name: /mark all active/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /clear completed \(3\)/i })
    ).toBeEnabled();
  });

  it("marks all tasks active when all tasks are currently completed", async () => {
    const user = userEvent.setup();
    const allDone = INITIAL_TASKS.map((task) => ({ ...task, completed: true }));
    render(<App tasks={allDone} />);

    await user.click(screen.getByRole("button", { name: /mark all active/i }));

    const checkboxes = screen.getAllByRole("checkbox");
    checkboxes.forEach((checkbox) => {
      expect(checkbox).not.toBeChecked();
    });
    expect(
      screen.getByRole("button", { name: /clear completed \(0\)/i })
    ).toBeDisabled();
  });

  it("clears completed tasks and disables Clear completed afterward", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    const clearBtn = screen.getByRole("button", {
      name: /clear completed \(1\)/i,
    });
    await user.click(clearBtn);

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByLabelText("Eat")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Sleep")).toBeInTheDocument();
    expect(screen.getByLabelText("Repeat")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /clear completed \(0\)/i })
    ).toBeDisabled();
  });

  it("disables both bulk action buttons when there are no tasks", () => {
    render(<App tasks={[]} />);

    expect(
      screen.getByRole("button", { name: /mark all completed/i })
    ).toBeDisabled();
    expect(
      screen.getByRole("button", { name: /clear completed \(0\)/i })
    ).toBeDisabled();
  });
});
