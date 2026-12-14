import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

const INITIAL_TASKS = [
  { id: "todo-0", name: "Low task", completed: false, priority: "low" },
  { id: "todo-1", name: "High task", completed: false, priority: "high" },
  { id: "todo-2", name: "Default task", completed: false },
];

describe("Task priorities and sorting", () => {
  it("renders priority badges and defaults missing priority to Medium", () => {
    render(<App tasks={INITIAL_TASKS} />);

    const items = screen.getAllByRole("listitem");
    expect(within(items[0]).getByText("Low")).toBeInTheDocument();
    expect(within(items[1]).getByText("High")).toBeInTheDocument();
    expect(within(items[2]).getByText("Medium")).toBeInTheDocument();
  });

  it("adds a new task with selected priority and resets dropdown to Medium", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    const input = screen.getByLabelText(/what needs to be done/i);
    const select = screen.getByLabelText(/^priority$/i);

    await user.type(input, "Urgent fix");
    await user.selectOptions(select, "high");
    await user.click(screen.getByRole("button", { name: /^add$/i }));

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(4);
    expect(within(items[3]).getByLabelText("Urgent fix")).toBeInTheDocument();
    expect(within(items[3]).getByText("High")).toBeInTheDocument();
    expect(select).toHaveValue("medium");
  });

  it("sorts tasks High -> Medium -> Low when toggled on and restores order when toggled off", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    const sortButton = screen.getByRole("button", {
      name: /sort by priority/i,
    });
    expect(sortButton).toHaveAttribute("aria-pressed", "false");

    await user.click(sortButton);
    expect(sortButton).toHaveAttribute("aria-pressed", "true");

    const sortedLabels = screen
      .getAllByRole("checkbox")
      .map((cb) => cb.labels[0].textContent);
    expect(sortedLabels).toEqual(["High task", "Default task", "Low task"]);

    await user.click(sortButton);
    const originalLabels = screen
      .getAllByRole("checkbox")
      .map((cb) => cb.labels[0].textContent);
    expect(originalLabels).toEqual(["Low task", "High task", "Default task"]);
  });

  it("updates a task priority in edit mode", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    await user.click(screen.getByRole("button", { name: /edit low task/i }));
    const editPriority = screen.getByLabelText(/priority for low task/i);
    expect(editPriority).toHaveValue("low");

    await user.selectOptions(editPriority, "high");
    await user.click(screen.getByRole("button", { name: /save/i }));

    const firstItem = screen.getAllByRole("listitem")[0];
    expect(within(firstItem).getByText("High")).toBeInTheDocument();
  });
});
