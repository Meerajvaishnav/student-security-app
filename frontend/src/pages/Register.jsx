import { useState } from "react";
import API from "../api/api";

export default function Register({ switchToLogin }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "student"   // default role
  });

  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submit = async () => {
    setIsLoading(true);
    try {
      await API.post("/auth/register", form);
      setMsg("✅ User registered successfully in database");
      setTimeout(() => {
        switchToLogin();
      }, 1500);
    } catch (err) {
      setMsg("❌ Registration failed: " + (err.response?.data?.message || "Unknown error"));
      console.error(err.response?.data || err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h2>NEW USER REGISTRATION</h2>

      <div className="form-group">
        <label>CHOOSE USERNAME</label>
        <input
          placeholder="Desired system ID..."
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>EMAIL ADDRESS</label>
        <input
          placeholder="Contact email..."
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>SET PASSWORD</label>
        <input
          type="password"
          placeholder="Secure passphrase..."
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>ACCESS LEVEL</label>
        <select onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="student">STUDENT (Read Only)</option>
          <option value="teacher">TEACHER (Write Access)</option>
          <option value="admin">ADMIN (Full Control)</option>
        </select>
      </div>

      <button className="primary block" onClick={submit} disabled={isLoading}>
        {isLoading ? "PROCESSING..." : "REGISTER USER"}
      </button>

      {msg && (
        <div className={`message ${msg.includes("❌") ? "error" : "success"}`}>
          {msg}
        </div>
      )}
    </div>
  );
}
