import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

const INITIAL_TASKS = [
  { id: "todo-0", name: "Buy groceries", completed: true },
  { id: "todo-1", name: "Buy books", completed: false },
  { id: "todo-2", name: "Walk the dog", completed: false },
];

describe("Search tasks", () => {
  it("filters tasks case-insensitively and updates the remaining count", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    const searchInput = screen.getByLabelText(/search tasks/i);
    await user.type(searchInput, "BUY");

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByLabelText("Buy groceries")).toBeInTheDocument();
    expect(screen.getByLabelText("Buy books")).toBeInTheDocument();
    expect(screen.queryByLabelText("Walk the dog")).not.toBeInTheDocument();
    expect(screen.getByText("2 tasks remaining")).toBeInTheDocument();
  });

  it("combines search query with Active and Completed filters", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    await user.type(screen.getByLabelText(/search tasks/i), "buy");
    await user.click(screen.getByRole("button", { name: /show active tasks/i }));

    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByLabelText("Buy books")).toBeInTheDocument();
    expect(screen.getByText("1 task remaining")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /show completed tasks/i })
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByLabelText("Buy groceries")).toBeInTheDocument();
  });

  it("shows an empty-state message when no tasks match the search query", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    await user.type(screen.getByLabelText(/search tasks/i), "nonexistent");

    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(
      screen.getByText(/no tasks match “nonexistent”\./i)
    ).toBeInTheDocument();
    expect(screen.getByText("0 tasks remaining")).toBeInTheDocument();
  });

  it("displays Clear button only when searching and restores all tasks on click", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    expect(
      screen.queryByRole("button", { name: /^clear$/i })
    ).not.toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search tasks/i);
    await user.type(searchInput, "dog");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);

    const clearButton = screen.getByRole("button", { name: /^clear$/i });
    await user.click(clearButton);

    expect(searchInput).toHaveValue("");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(
      screen.queryByRole("button", { name: /^clear$/i })
    ).not.toBeInTheDocument();
  });
});
