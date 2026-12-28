import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import FieldError from "../components/FieldError";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [touched, setTouched] = useState({ username: false, password: false });

  const usernameError = !username.trim()
    ? "Username is required"
    : username.trim().length < 3
      ? "Username must be at least 3 characters"
      : "";

  const passwordError = !password
    ? "Password is required"
    : password.length < 6
      ? "Password must be at least 6 characters"
      : "";

  const isValid = !usernameError && !passwordError;
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (!isValid) return;
    login(username.trim());
    navigate("/tasks");
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>Login</h1>

      <label htmlFor="username">Username</label>
      <input
        id="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, username: true }))}
      />
      {touched.username && usernameError && (
        <FieldError message={usernameError} />
      )}

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, password: true }))}
      />
      {touched.password && passwordError && (
        <FieldError message={passwordError} />
      )}

      <button type="submit" disabled={!isValid}>
        Log in
      </button>
    </form>
  );
}

export default LoginPage;
