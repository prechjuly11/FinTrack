import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { logoutUser } from "../auth/authService";
import { apiGet } from "../../lib/apiClient";
import { Link } from "react-router";
import DashboardSummary from "./DashboardSummary";

export default function DashboardPage() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [apiResult, setApiResult] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);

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

  async function checkBackendAuth() {
    setError("");
    setApiResult(null);
    setApiLoading(true);

    try {
      const result = await apiGet("/api/profile");

      setApiResult(result);

    } catch (error) {
      setError(error.message);

    } finally {
      setApiLoading(false);
    }
  }

  return (
    <div>
      <h1>FinTrack Dashboard</h1>

      <h2>
        Welcome, {user.user_metadata?.display_name || "User"}!
      </h2>

      <p>Email: {user.email}</p>

      <button
        type="button"
        onClick={checkBackendAuth}
        disabled={apiLoading}
      >
        {apiLoading
          ? "Checking..."
          : "Load My Profile"}
      </button>

      {apiResult && (
        <div>
          <p>{apiResult.message}</p>

          <h2>My Profile</h2>

          <p>Name: {apiResult.profile.display_name}</p>

          <p>Currency: {apiResult.profile.preferred_currency}</p>

          <p>Language: {apiResult.profile.language}</p>

          <p>User ID: {apiResult.profile.id}</p>
        </div>
      )}

      {error && <p role="alert">{error}</p>}

      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
      >
        {loading ? "Logging out..." : "Log out"}
      </button>
      <DashboardSummary />
      <DashboardTrends />
      <nav> 
        <Link to="/categories">
            Manage Categories
        </Link>
        <Link to="/transactions">
            Manage Transactions
        </Link>
      </nav>
    </div>
  );
}