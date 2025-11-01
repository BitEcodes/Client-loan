import express from "express";
import db from "./db.js";

const router = express.Router();

router.get("/services", (req, res) => {
  db.query("SELECT * FROM services", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

router.get("/service/:type", (req, res) => {
  const type = req.params.type;
  db.query("SELECT * FROM services WHERE type = ?", [type], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});



router.post("/addnewrequest", (req, res) => {
  const { mobile, email, amt, type, msg, code } = req.body;
  const sql = "INSERT INTO requests (mobile, email, amt, type, msg, code) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(sql, [mobile, email, amt, type, msg, code], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Request added", id: result.insertId });
  });
});

router.put("/updaterequest", (req, res) => {
  const { mobile, type, msg } = req.body;
  const sql = "UPDATE requests SET type = ?, msg = ? WHERE mobile = ?";
  db.query(sql, [type, msg, mobile], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Request updated" });
  });
});

router.delete("/deleterequest/:mobile", (req, res) => {
  db.query("DELETE FROM requests WHERE mobile = ?", [req.params.mobile], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Request deleted" });
  });
});


router.post("/addnewmember", (req, res) => {
  const { mobile, email, occupation, createpassword } = req.body;
  const sql = "INSERT INTO members (mobile, email, occupation, createpassword) VALUES (?, ?, ?, ?)";
  db.query(sql, [mobile, email, occupation, createpassword], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Member added", id: result.insertId });
  });
});

router.put("/updatepassword", (req, res) => {
  const { mobile, password } = req.body;
  const sql = "UPDATE members SET createpassword = ? WHERE mobile = ?";
  db.query(sql, [password, mobile], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Password updated" });
  });
});

router.delete("/cancelmember/:mobile", (req, res) => {
  db.query("DELETE FROM members WHERE mobile = ?", [req.params.mobile], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Member removed" });
  });
});


router.post("/service/type/calculate", (req, res) => {
  const { principal, rate, time } = req.body;

  if (!principal || !rate || !time) {
    return res.status(400).json({ error: "Please provide principal, rate, and time" });
  }

  const r = rate / (12 * 100);
  const n = time * 12;
  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - principal;

  res.json({
    emi: parseFloat(emi.toFixed(2)),
    totalPayment: parseFloat(totalPayment.toFixed(2)),
    totalInterest: parseFloat(totalInterest.toFixed(2))
  });
});

export default router;
