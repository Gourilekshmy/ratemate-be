const mongoose = require("mongoose");

const reviewSchema = mongoose.Schema({
  company: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: "",
  },
  productName: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  user: {
    type: String,
    default: "",
  },
  userMail: {
    type: String,
    required: true,
  },
  uploadedImages: {
    type: Array,
    required: true,
  },
});

module.exports = mongoose.model("review", reviewSchema);
