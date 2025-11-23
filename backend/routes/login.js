const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// ইউজার ডাটা — ডাটাবেসের পরিবর্তে সিম্পল অ্যারে (ডেমো)
// তোমার প্রকল্পে ডাটাবেস ইউজ করো
let users = [
  {
    id: 1,
    name: "Sujon",
    email: "sujonbdcalling@gmail.com",
    // password: hashed version of "123456"
    password: "$2a$10$u1UI41eLuwf/bHCQzwHZrOyn0lXfjR5eyPuD1ntAhB5QOqrHLvwN2",
  },
  // ... অন্যান্য ইউজার
];

const JWT_SECRET = "your_jwt_secret_key_here"; // এটা production এ env var হতে হবে

router.post("/", async (req, res) => {
    console.log("Request body:", req.body);
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // bcrypt দিয়ে পাসওয়ার্ড যাচাই
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // JWT টোকেন তৈরি
  const token = jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
});

module.exports = router;
