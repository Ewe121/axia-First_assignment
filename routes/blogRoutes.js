const express = require("express");
const Blog = require("../models/Blog");

const router = express.Router();

/* CREATE */
router.post("/", async (req, res) => {
  const blog = await Blog.create(req.body);
  res.status(201).json(blog);
});

/* READ ALL */
router.get("/", async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});

/* READ ONE */
router.get("/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.json(blog);
});

/* UPDATE */
router.put("/:id", async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(blog);
});

/* DELETE */
router.delete("/:id", async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Blog deleted" });
});

module.exports = router;