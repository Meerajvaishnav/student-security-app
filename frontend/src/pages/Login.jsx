import { useState } from "react";
import API from "../api/api";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async () => {
    try {
      const res = await API.post("/auth/login", {
        username,
        password
      });

      const otp = prompt("Enter OTP (check server console)");

      const verify = await API.post("/auth/verify-otp", {
        userId: res.data.userId,
        otp
      });

      localStorage.setItem("user", JSON.stringify(verify.data.user));
      onLogin(verify.data.user);

    } catch (err) {
      setMsg("❌ Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={submit}>Login</button>
      <p>{msg}</p>
    </div>
  );
}
