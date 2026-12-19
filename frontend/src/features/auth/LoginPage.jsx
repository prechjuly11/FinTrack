import { useState } from "react";
import { loginUser } from "./authService";
import { Link } from "react-router";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    try {
      setLoading(true);

      const data = await loginUser(email.trim(), password);

      setMessage("Login successful!");

      setPassword("");

      console.log("Authenticated:", Boolean(data.session));

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>FinTrack</h1>
      <h2>Welcome back</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="login-email">Email address</label>

          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </div>

        <div>
          <label htmlFor="login-password">Password</label>

          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        {message && <p role="status">{message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
      <p>
        <Link to="/forgot-password">
          Forgot password?
        </Link>
      </p>
        <p>
            Don't have an account?{" "}
            <Link to="/register">Create an account</Link>
        </p>

    </div>
  );
}

export default LoginPage;