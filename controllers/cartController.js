// 📁 controllers/cartController.js
// 🛒 Handles add, get, remove, and buy-now cart features

import asyncHandler from "express-async-handler";
import CartModel from "../models/CartModel.js";

// ✅ Add to Cart
// @route  POST /api/cart
// @access Protected
export const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  let cart = await CartModel.findOne({ user: req.user._id });

  if (!cart) {
    cart = new CartModel({
      user: req.user._id,
      items: [],
    });
  }

  if (!Array.isArray(cart.items)) {
    cart.items = [];
  }

  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }

  const updatedCart = await cart.save();
  res.status(201).json({
    message: "Product added to cart",
    cart: updatedCart,
  });
});

// ✅ Get User Cart
// @route  GET /api/cart
// @access Protected
export const getCart = asyncHandler(async (req, res) => {
  const cart = await CartModel.findOne({ user: req.user._id }).populate("items.product");

  if (!cart) {
    return res.status(404).json({ message: "Cart not found" });
  }

  res.json(cart);
});

// ✅ Remove item from Cart
// @route  DELETE /api/cart/:productId
// @access Protected
export const removeFromCart = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  const cart = await CartModel.findOne({ user: req.user._id });

  if (!cart) {
    return res.status(404).json({ message: "Cart not found" });
  }

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId
  );

  const updatedCart = await cart.save();
  res.json({
    message: "Item removed from cart",
    cart: updatedCart,
  });
});

// ✅ Buy Now (clears cart and adds only 1 item)
// @route  POST /api/cart/buy-now
// @access Protected
export const buyNow = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || !quantity) {
    res.status(400);
    throw new Error("Product ID and quantity are required");
  }

  // 🧹 Clear existing cart
  let cart = await CartModel.findOne({ user: req.user._id });

  if (cart) {
    cart.items = [];
  } else {
    cart = new CartModel({ user: req.user._id, items: [] });
  }

  // ➕ Add only this product
  cart.items.push({ product: productId, quantity });
  const updatedCart = await cart.save();

  res.status(201).json({
    message: "Buy now cart ready",
    cart: updatedCart,
  });
});
    // ✅ Checkout Cart Items
// @route  POST /api/cart/checkout
// @access Protected
export const checkoutCart = asyncHandler(async (req, res) => {
  const cart = await CartModel.findOne({ user: req.user._id }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    res.status(400);
    throw new Error("Cart is empty");
  }

  // 🧮 Calculate total amount
  const totalAmount = cart.items.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);

  // 🔄 Simulate UPI Payment (Dummy)
  const paymentStatus = "Success"; // future: actual UPI gateway

  // 🧹 Clear cart after checkout
  cart.items = [];
  await cart.save();

  res.status(200).json({
    message: "Checkout successful",
    paymentStatus,
    totalAmount,
    items: cart.items,
  });
});
