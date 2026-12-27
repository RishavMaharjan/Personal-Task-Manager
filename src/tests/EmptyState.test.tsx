import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import EmptyState from "../components/EmptyState";

describe("EmptyState", () => {
  it("shows the message it is given", () => {
    render(<EmptyState message="No tasks yet" />);

    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
  });
});
