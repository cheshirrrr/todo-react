import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

const INITIAL_TASKS = [
  { id: "todo-0", name: "Eat", completed: true },
  { id: "todo-1", name: "Sleep", completed: false },
];

describe("Task input validation", () => {
  it("prevents adding an empty or whitespace-only task and shows an error", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    const input = screen.getByLabelText(/what needs to be done/i);
    const addButton = screen.getByRole("button", { name: /^add$/i });

    await user.click(addButton);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Task name cannot be empty."
    );
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);

    await user.type(input, "   ");
    await user.click(addButton);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Task name cannot be empty."
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("prevents adding a duplicate task name (case-insensitive)", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    const input = screen.getByLabelText(/what needs to be done/i);
    const addButton = screen.getByRole("button", { name: /^add$/i });

    await user.type(input, "  eat  ");
    await user.click(addButton);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "A task with this name already exists."
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("clears the error on input and adds a trimmed valid task", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    const input = screen.getByLabelText(/what needs to be done/i);
    const addButton = screen.getByRole("button", { name: /^add$/i });

    await user.click(addButton);
    expect(screen.getByRole("alert")).toBeInTheDocument();

    await user.type(input, "  Exercise  ");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    await user.click(addButton);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByLabelText("Exercise")).toBeInTheDocument();
  });

  it("pre-populates edit input and validates empty and duplicate renames", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    await user.click(screen.getByRole("button", { name: /edit sleep/i }));
    const editInput = screen.getByLabelText(/new name for sleep/i);
    expect(editInput).toHaveValue("Sleep");

    await user.clear(editInput);
    await user.click(screen.getByRole("button", { name: /save/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Task name cannot be empty."
    );

    await user.type(editInput, "EAT");
    await user.click(screen.getByRole("button", { name: /save/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "A task with this name already exists."
    );

    await user.clear(editInput);
    await user.type(editInput, "  Nap  ");
    await user.click(screen.getByRole("button", { name: /save/i }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Nap")).toBeInTheDocument();
  });

  it("clears validation error when cancelling edit", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    await user.click(screen.getByRole("button", { name: /edit eat/i }));
    const editInput = screen.getByLabelText(/new name for eat/i);
    await user.clear(editInput);
    await user.click(screen.getByRole("button", { name: /save/i }));
    expect(screen.getByRole("alert")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /cancel/i }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Eat")).toBeInTheDocument();
  });
});
