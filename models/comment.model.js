const mongoose = require("mongoose");

const CommentSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },

  articleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Article",
    required: true,
    index: true,
  },

  opinion: {
    type: String,
    trim: true,
    required: [true, "Please enter your comment"],
  },
},
{
  timestamps: true,
});


module.exports = mongoose.model("Comment", CommentSchema);