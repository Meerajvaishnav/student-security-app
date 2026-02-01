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

  // Logout function
  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <div className="app-wrapper">
      {!user ? (
        <div className="container">
          <h1>SECURE PORTAL ACCESS</h1>
          
          {showRegister ? (
            <Register switchToLogin={() => setShowRegister(false)} />
          ) : (
            <Login onLogin={setUser} />
          )}

          <div className="text-center mt-2">
            <p style={{ display: 'inline', marginRight: '10px' }}>
              {showRegister ? "Already have an ID?" : "Need new credentials?"}
            </p>
            <button 
              className="text-btn"
              style={{ border: 'none', padding: '0', textDecoration: 'underline' }}
              onClick={() => setShowRegister(!showRegister)}
            >
              {showRegister ? "Login here" : "Initialize Account"}
            </button>
          </div>
        </div>
      ) : (
        <div className="container container-wide">
          <header className="flex-between mb-2" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
            <div>
              <h2 style={{ margin: 0, border: 'none', fontSize: '1.2rem' }}>STUDENT SECURITY GRID</h2>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>
                CURRENT USER: {user.role.toUpperCase()}
              </div>
            </div>
            <button className="danger" onClick={handleLogout}>
              TERMINATE SESSION
            </button>
          </header>

          <main>
            {/* Teacher/Admin can create records */}
            {(user.role === "teacher" || user.role === "admin") && (
              <>
                <CreateAcademicRecord />
                <hr />
              </>
            )}

            <ViewAcademicRecord />
          </main>
        </div>
      )}
    </div>
  );
}
