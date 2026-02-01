import { useState } from "react";
import API from "../api/api";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submit = async () => {
    if (!username || !password) {
      setMsg("❌ Please enter both username and password");
      return;
    }

    setIsLoading(true);
    try {
      const res = await API.post("/auth/login", {
        username,
        password
      });

      // TODO: In a real app, use a modal or a better UI for OTP
      const otp = prompt("AUTHENTICATION REQUIRED: Enter OTP (check server console)");

      if (!otp) {
        setMsg("❌ Authentication cancelled");
        setIsLoading(false);
        return;
      }

      const verify = await API.post("/auth/verify-otp", {
        userId: res.data.userId,
        otp
      });

      localStorage.setItem("user", JSON.stringify(verify.data.user));
      onLogin(verify.data.user);

    } catch (err) {
      setMsg("❌ Access Denied: Invalid credentials");
      setIsLoading(false);
    }
  };

  return (
    <div className="login-form">
      <h2>IDENTITY VERIFICATION</h2>

      <div className="form-group">
        <label>USERNAME ID</label>
        <input
          placeholder="Enter system ID..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>ACCESS CODE</label>
        <input
          type="password"
          placeholder="Enter password..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
        />
      </div>

      <button className="primary block" onClick={submit} disabled={isLoading}>
        {isLoading ? "AUTHENTICATING..." : "INITIATE SESSION"}
      </button>

      {msg && (
        <div className={`message ${msg.includes("❌") ? "error" : "success"}`}>
          {msg}
        </div>
      )}
    </div>
  );
}
