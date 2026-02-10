const express = require("express");
const authenticateToken = require("../middleware/auth.middleware");

const router = express.Router();
const {
    getComments,
    getComment, 
    createComment, 
    updateComment, 
    deleteComment
} = require('../controllers/comment.controller.js');

// Public route
router.get('/', getComments);
router.get("/:id", getComment);

// Protected route (only logged-in users)
router.post("/", authenticateToken, createComment);
router.put("/:id", authenticateToken, updateComment);
router.delete("/:id", authenticateToken, deleteComment);

module.exports = router;