import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import FormField from "../components/FormField";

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
      <FormField
        id="username"
        label="Username"
        value={username}
        error={touched.username ? usernameError : ""}
        onChange={setUsername}
        onBlur={() => setTouched((t) => ({ ...t, username: true }))}
      />
      <FormField
        id="password"
        label="Password"
        type="password"
        value={password}
        error={touched.password ? passwordError : ""}
        onChange={setPassword}
        onBlur={() => setTouched((t) => ({ ...t, password: true }))}
      />

      <button type="submit" disabled={!isValid}>
        Log in
      </button>
    </form>
  );
}

export default LoginPage;
