const express = require("express");
const router = express.Router();
const crypto = require("crypto");

let resetTokens = {}; // { token: userEmail }

router.post("/", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const token = crypto.randomBytes(20).toString("hex");
  resetTokens[token] = email;

  console.log(`Password reset link: http://localhost:3000/reset-password?token=${token}`);

  res.json({ message: "Password reset link sent to your email (demo)" });
});

module.exports = router;
