import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Not connected");
  const [status, setStatus] = useState("idle");

  async function checkBackend() {
    setStatus("loading");
    setMessage("Connecting to backend...");

    try {
      const response = await fetch(
        "http://localhost:3000/api/v1/health"
      );

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data = await response.json();

      setMessage(data.message);
      setStatus("success");
    } catch (error) {
      setMessage("Unable to connect to backend");
      setStatus("error");

      console.error(error);
    }
  }

  return (
    <main className="app">
      <h1>FinTrack</h1>

      <h2>Smart Personal Finance Management System</h2>

      <p>
        Track your income, manage expenses,
        and achieve your financial goals.
      </p>

      <button
        onClick={checkBackend}
        disabled={status === "loading"}
      >
        {status === "loading"
          ? "Connecting..."
          : "Check Backend Connection"}
      </button>

      <p className={`status ${status}`}>
        {message}
      </p>
    </main>
  );
}

export default App;