import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Layout() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <nav>
        <Link to="/tasks">Tasks</Link>
        <Link to="/tasks/new">New task</Link>
        {token ? (
          <button type="button" onClick={handleLogout}>
            Log out
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
      <main>
        {token && (
          <p>
            Note: changes to tasks are not saved. Refreshing the page resets
            them.
          </p>
        )}
        <Outlet />
      </main>
    </>
  );
}
