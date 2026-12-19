import { useState } from "react";
import { Link } from "react-router";
import { requestPasswordReset } from "./authService";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      await requestPasswordReset(email.trim());

      setMessage(
        "If an account exists, password reset instructions will be sent to your email."
      );

    } catch {
      setError("Unable to process your request. Please try again later.");

    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>FinTrack</h1>
      <h2>Forgot password?</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        {message && <p role="status">{message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send reset link"}
        </button>
      </form>

      <Link to="/login">Back to login</Link>
    </div>
  );
}