// 📁 controllers/productController.js

import asyncHandler from "express-async-handler";
import ProductModel from "../models/ProductModel.js";

// ✅ GET all products with optional search & category filtering
// @route GET /api/products?keyword=shoe&category=sneakers
// @access Public
export const getProducts = asyncHandler(async (req, res) => {
  const keyword = req.query.keyword
    ? {
        name: { $regex: req.query.keyword, $options: "i" }, // case-insensitive search
      }
    : {};

  const categoryFilter = req.query.category
    ? { category: req.query.category }
    : {};

  const products = await ProductModel.find({
    ...keyword,
    ...categoryFilter,
  });

  res.json(products);
});

// ✅ Get single product by ID
// @route  GET /api/products/:id
// @access Public
export const getProductById = asyncHandler(async (req, res) => {
  const product = await ProductModel.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error("Product not found");
  }
});

// ✅ Add new product
// @route  POST /api/products/add
// @access Protected
export const addProduct = asyncHandler(async (req, res) => {
  const { name, price, category, image, description, stock } = req.body;

  const product = await ProductModel.create({
    name,
    price,
    category,
    image,
    description,
    stock,
    user: req.user._id,
  });

  res.status(201).json({
    message: "Product added successfully",
    product,
  });
});
