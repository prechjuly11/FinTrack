import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "./AuthContext";
import { resetPassword } from "./authService";

export default function ResetPasswordPage() {
  const { user, loading: authLoading } = useAuth();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await resetPassword(password);

      setMessage("Password updated successfully!");

      setPassword("");
      setConfirmPassword("");

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  }

  if (authLoading) {
    return <p>Checking authentication...</p>;
  }

  if (!user) {
    return (
      <div>
        <h2>No valid authentication session</h2>
        <p>Please request a new password reset link.</p>

        <Link to="/forgot-password">
          Request another link
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>FinTrack</h1>
      <h2>Reset your password</h2>

      <p>Account: {user.email}</p>

      {message ? (
        <div>
          <p role="status">{message}</p>
          <Link to="/dashboard">Continue to dashboard</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="password">New password</label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          <div>
            <label htmlFor="confirmPassword">
              Confirm new password
            </label>

            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              autoComplete="new-password"
              required
            />
          </div>

          {error && <p role="alert">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update password"}
          </button>
        </form>
      )}
    </div>
  );
}