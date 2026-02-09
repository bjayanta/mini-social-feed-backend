const Comment = require("../models/comment.model");

// Get all comments
const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({})
        .populate("userId", "username")
        .populate("articleId", "title");

    res.status(200).json(comments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Get a single comment by ID
const getComment = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await Comment.findById(id)
        .populate("userId", "username")
        .populate("articleId", "title");
    
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    res.status(200).json(comment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Create a new comment
const createComment = async (req, res) => {
  try {
    const { userId, articleId, opinion } = req.body;
    const comment = await Comment.create({ userId, articleId, opinion });
    res.status(201).json(comment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Update an existing comment by ID
const updateComment = async (req, res) => {
  try {
    const { id } = req.params;

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No data provided to update" });
    }

    const comment = await Comment.findByIdAndUpdate(id, req.body, { new: true });
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    res.status(200).json(comment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Delete a comment by ID
const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findByIdAndDelete(id);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getComments,
  getComment,
  createComment,
  updateComment,
  deleteComment,
};