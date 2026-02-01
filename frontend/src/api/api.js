import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Attach user ID & role (Student Management System)
API.interceptors.request.use((config) => {
  if (!config.url.includes("/auth")) {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      config.headers["x-user-id"] = user.id;     // student / teacher / admin ID
      config.headers["x-user-role"] = user.role; // student / teacher / admin
    }
  }
  return config;
});

export default API;
