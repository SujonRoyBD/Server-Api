const express = require("express");
const router = express.Router();

let categories = [
  { id: 1, name: "Action", description: "Movies with a lot of action and stunts", contentCount: 248, status: "Deactive" },
  { id: 2, name: "Comedy", description: "Funny movies to make you laugh", contentCount: 176, status: "Deactive" },
  { id: 3, name: "Drama", description: "Emotional and story-driven movies", contentCount: 215, status: "Active" },
  { id: 4, name: "Horror", description: "Scary movies with suspense", contentCount: 120, status: "Active" },
  { id: 5, name: "Sci-Fi", description: "Futuristic and science-based movies", contentCount: 189, status: "Deactive" },
  { id: 6, name: "Romance", description: "Love and relationship based movies", contentCount: 98, status: "Active" },
];

// GET all categories
router.get("/", (req, res) => {
  res.json(categories);
});

// PUT update category by id (correct path here)
router.put("/:id", (req, res) => {
  const categoryId = parseInt(req.params.id);
  const updatedData = req.body;

  const index = categories.findIndex((cat) => cat.id === categoryId);
  if (index === -1) {
    return res.status(404).json({ error: "Category not found" });
  }

  categories[index] = {
    ...categories[index],
    ...updatedData,
    id: categoryId,
  };

  res.json(categories[index]);
});

module.exports = router;