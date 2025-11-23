const express = require("express");
const router = express.Router();

let users = [
  { id: 1, name: "Sujon", email: "sujonbdcalling@gmail.com", password:"1234"},
  { id: 2, name: "Robin", email: "ereererewrreser", password:"4353"},
  { id: 3, name: "Sujosdfn", email: "ereefasfdrereser", password:"2sdfs323"},
  { id: 4, name: "Robsdfsin", email: "ereesfsdrereser", password:"4xcv353"},
  { id: 5, name: "Sussjon", email: "ereererefddser", password:"232dsfsd3"},
  { id: 6, name: "Rosdfsdfbin", email: "ereerereser", password:"435xcv3"},
  { id: 7, name: "Susdfsdjon", email: "ereerexcvvreser", password:"23dfg23"},
  { id: 8, name: "Roxcvczvbin", email: "ereererezxvser", password:"43vcx53"},
];

// GET /api/users - সব ইউজার দেখাবে
router.get("/", (req, res) => {
  res.json(users);
});

// GET /api/users/:id - এক ইউজারের ডিটেইল দেখাবে
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
});

// POST /api/users - নতুন ইউজার যোগ করবে
router.post("/", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name,
    email,
    password,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT /api/users/:id - ইউজারের ডাটা আপডেট করবে
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, email, password } = req.body;

  // Optional: শুধু যেসব ফিল্ড আসছে সেগুলো আপডেট করবো
  if (name) users[userIndex].name = name;
  if (email) users[userIndex].email = email;
  if (password) users[userIndex].password = password;

  res.json(users[userIndex]);
});

// DELETE /api/users/:id - ইউজার ডিলিট করবে
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const deletedUser = users.splice(userIndex, 1);
  res.json({ message: "User deleted", user: deletedUser[0] });
});

module.exports = router;
