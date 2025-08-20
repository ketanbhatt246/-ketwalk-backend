import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  registerHandler,
  loginHandler,
  getProfile,
  updateProfile,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerHandler);
router.post("/login", loginHandler);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile); // 🆕 Update profile route

export default router;
