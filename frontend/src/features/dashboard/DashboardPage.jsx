import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { logoutUser } from "../auth/authService";

export default function DashboardPage() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");
    setLoading(true);

    try {
      await logoutUser();
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>FinTrack Dashboard</h1>

      <h2>
        Welcome, {user.user_metadata?.display_name || "User"}!
      </h2>

      <p>Email: {user.email}</p>
      <p>You are successfully authenticated.</p>

      {error && <p role="alert">{error}</p>}

      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
      >
        {loading ? "Logging out..." : "Log out"}
      </button>
    </div>
  );
}