const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");

let users = require("./data/users");  // <-- same users shared

router.post("/", async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password: hashedPassword,
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created successfully",
    user: { id: newUser.id, name: newUser.name, email: newUser.email }
  });
});

module.exports = router;
