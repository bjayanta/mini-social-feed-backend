require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const authRoute = require("./routes/auth.route.js");
const articleRoute = require("./routes/article.route.js");
const commentRoute = require("./routes/comment.route.js");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/api/auth", authRoute);
app.use("/api/articles", articleRoute);
app.use("/api/comments", commentRoute);

app.get("/", (req, res) => {
  res.send("Hello from Node API Server Updated");
});

// Environment check
if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is missing in .env file");
  process.exit(1);
}

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to database!");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Connection failed!", err.message);
  });
