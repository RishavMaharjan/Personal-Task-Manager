import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Loader from "../components/Loader";

describe("Loader", () => {
  it("shows a loading status", () => {
    // 1. render Loader
    render(<Loader />);

    // 2. check an element with role "status" is on screen
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});
