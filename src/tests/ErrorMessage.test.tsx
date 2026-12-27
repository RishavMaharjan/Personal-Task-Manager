import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ErrorMessage from "../components/ErrorMessage";

describe("ErrorMessage", () => {
  it("calls onRetry when the button is clicked", () => {
    const onRetry = vi.fn();

    // 1. render ErrorMessage with a message and onRetry
    render(<ErrorMessage message="Something broke" onRetry={onRetry} />);

    // 2. click the button
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));

    // 3. check onRetry was called
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
