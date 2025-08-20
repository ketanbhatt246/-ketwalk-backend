import express from "express";
import {
  getProducts,
  getProductById,
  addProduct,
} from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🔍 Search & fetch all products (supports ?keyword= search)
router.get("/", getProducts);

// ✅ Add new product (protected route)
router.post("/add", protect, addProduct);

// 🔍 Fetch single product by ID (keep this last to avoid conflict with /add)
router.get("/:id", getProductById);

export default router;
