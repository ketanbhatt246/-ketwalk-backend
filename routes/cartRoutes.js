// 📁 routes/cartRoutes.js
// 🛒 Handles all cart-related routes: add, get, remove

import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  buyNow,
  checkoutCart, // ✅ Add this
} from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Add to cart OR Get all cart items for logged-in user
router.route("/")
  .post(protect, addToCart)   // POST /api/cart
  .get(protect, getCart);     // GET  /api/cart

// ✅ Remove item from cart by product ID
router.route("/:productId")
  .delete(protect, removeFromCart); // DELETE /api/cart/:productId
router.route("/buy-now").post(protect, buyNow); // ✅ New route
router.route("/checkout").post(protect, checkoutCart);
export default router;
