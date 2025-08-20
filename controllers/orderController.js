// 📁 controllers/orderController.js

import asyncHandler from "express-async-handler";
import OrderModel from "../models/OrderModel.js";
import CartModel from "../models/CartModel.js";

// ✅ Place a new order (checkout)
// @route  POST /api/orders
// @access Protected
export const placeOrder = asyncHandler(async (req, res) => {
  const cart = await CartModel.findOne({ user: req.user._id }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const orderItems = cart.items.map((item) => ({
    product: item.product._id,
    quantity: item.quantity,
  }));

  const totalPrice = cart.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const order = await OrderModel.create({
    user: req.user._id,
    orderItems,
    totalPrice,
  });

  cart.items = [];
  await cart.save();

  res.status(201).json({ message: "Order placed successfully", order });
});

// ✅ Get order history for user
// @route  GET /api/orders/history
// @access Protected
export const getUserOrders = asyncHandler(async (req, res) => {
  const orders = await OrderModel.find({ user: req.user._id }).populate("orderItems.product");
  res.json(orders);
});

// ✅ Get all orders (Admin only)
// @route  GET /api/orders/admin
// @access Admin
export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await OrderModel.find({})
    .populate("user", "name email")
    .populate("orderItems.product");
  res.json(orders);
});

// ✅ Update order status (Admin only)
// @route  PUT /api/orders/:orderId/status
// @access Admin
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body; // e.g., "Shipped", "Delivered"
  const order = await OrderModel.findById(req.params.orderId);

  if (order) {
    order.orderStatus = status || order.orderStatus;
    await order.save();
    res.json({ message: "Order status updated", order });
  } else {
    res.status(404);
    throw new Error("Order not found");
  }
});

// ✅ Mark order as Paid
// @route  PUT /api/orders/:orderId/pay
// @access Protected
export const markAsPaid = asyncHandler(async (req, res) => {
  const order = await OrderModel.findById(req.params.orderId);

  if (order) {
    order.paymentStatus = "Paid";
    await order.save();
    res.json({ message: "Order marked as paid", order });
  } else {
    res.status(404);
    throw new Error("Order not found");
  }
});
