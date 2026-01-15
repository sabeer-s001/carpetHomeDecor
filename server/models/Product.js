const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    image: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    brand: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, min: 0 },
    totalStock: { type: Number, required: true, min: 0 },
    averageReview: { type: Number, default: 0 },
    features: [String],
    dimensions: String,
    shipping: String,
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    images: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);