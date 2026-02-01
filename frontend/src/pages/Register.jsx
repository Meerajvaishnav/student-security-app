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

  const submit = async () => {
    try {
      await API.post("/auth/register", form);
      setMsg("✅ Registration successful");
      switchToLogin();
    } catch (err) {
      setMsg("❌ Registration failed");
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div>
      <h2>🎓 Student Management Sign Up</h2>

      <input
        placeholder="Username"
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />

      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <select onChange={(e) => setForm({ ...form, role: e.target.value })}>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
        <option value="admin">Admin</option>
      </select>

      <button className="b1" onClick={submit}>Register</button>
      <p>{msg}</p>
    </div>
  );
}
