const express = require("express");
const connectDB = require("./db");
const cors = require("cors");
const app = express();
app.use(cors({
  origin: true,
  credentials: true
}));

// import routes
const authRoutes = require("./routes/auth");
const academicRecordRoutes = require("./routes/academicRecord");
connectDB();

app.use(express.json());

// test routes
app.get("/test", (req, res) => {
  res.send("TEST ROUTE WORKING");
});

app.get("/", (req, res) => {
  res.send("STUDENT MANAGEMENT SYSTEM RUNNING");
});

// connect routes
app.use("/api/auth", authRoutes);
app.use("/api/academic", academicRecordRoutes);


app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
