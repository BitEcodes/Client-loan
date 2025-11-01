// server.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Test route
app.get("/", (req, res) => {
  res.send("Civil Loan API is running ");
});

// 1️⃣ GET all services
app.get("/services", (req, res) => {
  const q = "SELECT * FROM services";
  db.query(q, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// 2️⃣ POST a new loan request
app.post("/requests", (req, res) => {
  const { mobile, email, amt, type, msg, code } = req.body;
  const q = "INSERT INTO requests (mobile, email, amt, type, msg, code) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(q, [mobile, email, amt, type, msg, code], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Request submitted successfully ✅" });
  });
});

// 3️⃣ Register new member
app.post("/members", (req, res) => {
  const { mobile, email, occupation, createpassword } = req.body;
  const q = "INSERT INTO members (mobile, email, occupation, createpassword) VALUES (?, ?, ?, ?)";
  db.query(q, [mobile, email, occupation, createpassword], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Member registered successfully ✅" });
  });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
