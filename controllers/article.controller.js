const Article = require("../models/article.model");

// Get all articles
const getArticles = async (req, res) => {
  try {
    const articles = await Article.find({});
    res.status(200).json(articles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Get a single article by ID
const getArticle = async (req, res) => {
  try {
    const { id } = req.params;

    const article = await Article.findById(id);
    if (!article) return res.status(404).json({ message: "Article not found" });
    
    res.status(200).json(article);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new article
const createArticle = async (req, res) => {
  try {
    const { title, description } = req.body;
    const article = await Article.create({ title, description });
    res.status(201).json(article);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Update an existing article by ID
const updateArticle = async (req, res) => {
  try {
    const { id } = req.params;

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No data provided to update" });
    }

    const article = await Article.findByIdAndUpdate(id, req.body, { new: true });
    if (!article) return res.status(404).json({ message: "Article not found" });

    res.status(200).json(article);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Delete an article by ID
const deleteArticle = async (req, res) => {
  try {
    const { id } = req.params;

    const article = await Article.findByIdAndDelete(id);

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.status(200).json({ message: "Article deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
};