import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

const INITIAL_TASKS = [
  { id: "todo-0", name: "Eat", completed: true },
  { id: "todo-1", name: "Sleep", completed: false },
  { id: "todo-2", name: "Repeat", completed: false },
];

describe("Progress bar and filter counts", () => {
  it("displays initial completion progress and per-filter task counts", () => {
    render(<App tasks={INITIAL_TASKS} />);

    expect(screen.getByText("1 of 3 completed")).toBeInTheDocument();
    expect(screen.getByText("33%")).toBeInTheDocument();

    const progressbar = screen.getByRole("progressbar", {
      name: /task completion progress/i,
    });
    expect(progressbar).toHaveAttribute("aria-valuenow", "33");
    expect(progressbar).toHaveAttribute("aria-valuemin", "0");
    expect(progressbar).toHaveAttribute("aria-valuemax", "100");

    expect(
      screen.getByRole("button", { name: /show all \(3\) tasks/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /show active \(2\) tasks/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /show completed \(1\) tasks/i })
    ).toBeInTheDocument();
  });

  it("updates progress and filter counts when toggling, adding, and deleting tasks", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    await user.click(screen.getByLabelText("Sleep"));
    expect(screen.getByText("2 of 3 completed")).toBeInTheDocument();
    expect(screen.getByText("67%")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /show active \(1\) tasks/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /show completed \(2\) tasks/i })
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/what needs to be done/i), "Code");
    await user.click(screen.getByRole("button", { name: /^add$/i }));
    expect(screen.getByText("2 of 4 completed")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /show all \(4\) tasks/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /delete repeat/i }));
    expect(screen.getByText("2 of 3 completed")).toBeInTheDocument();
    expect(screen.getByText("67%")).toBeInTheDocument();
  });

  it("handles empty task list with 0% progress", () => {
    render(<App tasks={[]} />);

    expect(screen.getByText("0 of 0 completed")).toBeInTheDocument();
    expect(screen.getByText("0%")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "0"
    );
    expect(
      screen.getByRole("button", { name: /show all \(0\) tasks/i })
    ).toBeInTheDocument();
  });

  it("reaches 100% when all tasks are completed", async () => {
    const user = userEvent.setup();
    render(<App tasks={INITIAL_TASKS} />);

    await user.click(screen.getByLabelText("Sleep"));
    await user.click(screen.getByLabelText("Repeat"));

    expect(screen.getByText("3 of 3 completed")).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "100"
    );
  });
});
