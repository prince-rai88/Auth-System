import React, { useEffect, useState } from "react";
import { setAuthToken } from "./api.js";
import AuthPage from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";

const getInitialToken = () => localStorage.getItem("access_token") || "";

export default function App() {
  const [token, setToken] = useState(getInitialToken());

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  const handleAuthSuccess = (accessToken, refreshToken) => {
    localStorage.setItem("access_token", accessToken);
    localStorage.setItem("refresh_token", refreshToken);
    setToken(accessToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setToken("");
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Auth System</h1>
        {token ? (
          <button type="button" onClick={handleLogout} className="button">
            Logout
          </button>
        ) : null}
      </header>
      {token ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <AuthPage onAuthSuccess={handleAuthSuccess} />
      )}
    </div>
  );
}
