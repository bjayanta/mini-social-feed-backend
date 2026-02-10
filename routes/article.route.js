const express = require("express");
const authenticateToken = require("../middleware/auth.middleware");

const router = express.Router();
const {
    getArticles, 
    getArticle, 
    createArticle, 
    updateArticle, 
    deleteArticle
} = require('../controllers/article.controller.js');

// Public route
router.get("/", getArticles);
router.get("/:id", getArticle);

// Protected route (only logged-in users)
router.post("/", authenticateToken, createArticle);
router.put("/:id", authenticateToken, updateArticle);
router.delete("/:id", deleteArticle);

module.exports = router;