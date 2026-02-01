import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateAcademicRecord from "./pages/CreateRecord"; 
import ViewAcademicRecord from "./pages/ViewRecord";
import "./App.css";


export default function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  // NOT LOGGED IN → SHOW LOGIN / REGISTER
  if (!user) {
    return (
      <div className="container">
        <h1> Student Management Security App</h1>

        {showRegister ? (
          <Register switchToLogin={() => setShowRegister(false)} />
        ) : (
          <Login onLogin={setUser} />
        )}

        <button onClick={() => setShowRegister(!showRegister)}>
          {showRegister ? "Go to Login" : "Create Account"}
        </button>
      </div>
    );
  }

  // LOGGED IN → SHOW DASHBOARD
  return (
    <div className="container">
      <h1>Student Records Management & Security</h1>
      <p>
        Logged in as: <b>{user.role.toUpperCase()}</b>
      </p>

      {/* Teacher/Admin can create records, Students can only view */}
      {(user.role === "teacher" || user.role === "admin") && (
        <>
          <CreateAcademicRecord />
          <hr />
        </>
      )}

      <ViewAcademicRecord />

      <button
        onClick={() => {
          localStorage.clear();
          setUser(null);
        }}
      >
        Logout
      </button>
    </div>
  );
}
