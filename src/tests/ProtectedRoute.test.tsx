import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuthStore } from "../store/authStore";

function renderAtTasks() {
  render(
    <MemoryRouter initialEntries={["/tasks"]}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/tasks" element={<p>Task page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProtectedRoute", () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  it("sends logged-out users to login", () => {
    renderAtTasks();
    expect(screen.getByText("Login page")).toBeInTheDocument();
  });

  it("shows the page to logged-in users", () => {
    useAuthStore.getState().login("testuser");
    renderAtTasks();
    expect(screen.getByText("Task page")).toBeInTheDocument();
  });
});
