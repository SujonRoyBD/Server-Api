const express = require("express");
const router = express.Router();

const users = [
  { id: 1, name: "Sujon", email: "ereerereser", img: "/assets/ourUnique.jpg.png" },
  { id: 2, name: "Robin", email: "ereerereser", img: "/assets/ourUnique.jpg.png" },
];

// GET /api/users
router.get("/", (req, res) => {
  res.json(users);
});

// POST /api/contact (optional)
router.post("/contact", (req, res) => {
  res.json({ message: "Form received", data: req.body });
});

module.exports = router;
