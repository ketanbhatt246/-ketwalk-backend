// 📁 controllers/authController.js
// 🔐 Handles user registration, login, profile fetch, and profile update

import asyncHandler from "express-async-handler";
import UserModel from "../models/UserModel.js";
import generateJWT from "../utils/jwtToken.js";

// ✅ Register user controller
export const registerHandler = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // 🔍 Check if user already exists
  const userExists = await UserModel.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  // 🆕 Create new user
  const user = await UserModel.create({ name, email, password });

  // 🪪 Send token if created
  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateJWT(user._id),
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

// ✅ Login user controller
export const loginHandler = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // 🔍 Find user
  const user = await UserModel.findOne({ email });

  // 🔐 Match password & return token
  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateJWT(user._id),
    });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

// ✅ Get user profile controller (protected)
export const getProfile = asyncHandler(async (req, res) => {
  if (req.user) {
    res.json({
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      isAdmin: req.user.isAdmin,
    });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

// ✅ Update user profile controller (protected)
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await UserModel.findById(req.user._id);

  if (user) {
    // 🔁 Update only the fields that were sent
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
      token: generateJWT(updatedUser._id),
    });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});
