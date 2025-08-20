import express from "express";
import {
  placeOrder,
  getUserOrders,
  getAllOrders,
  markAsPaid,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🧾 Place a new order
router.route("/").post(protect, placeOrder);

// 📜 Get logged-in user's order history
router.route("/history").get(protect, getUserOrders);

// 👑 Get all orders (admin only)
router.route("/all").get(protect, isAdmin, getAllOrders);
router.route("/:orderId/pay").put(protect, markAsPaid);
router.route("/:orderId/status").put(protect, isAdmin, updateOrderStatus); // admin update
router.put("/:orderId/pay", protect, markAsPaid);

export default router;
