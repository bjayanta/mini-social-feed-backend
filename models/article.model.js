const mongoose = require("mongoose");

const ArticleSchema = mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please enter post title"],
    trim: true,
  },

  description: {
    type: String,
    trim: true,
    default: "",
  },

  likes: {
    type: Number,
    default: 0,
    min: 0,
  },
},
{
  timestamps: true,
});

module.exports = mongoose.model("Article", ArticleSchema);