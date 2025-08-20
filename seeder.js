import mongoose from "mongoose";
import dotenv from "dotenv";
import colors from "colors";
import Product from "./models/Product.js";
import products from "./data/products.js";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Product.deleteMany(); // Clear existing
    await Product.insertMany(products); // Insert dummy
    console.log(colors.green.inverse("✅ Data Imported Successfully"));
    process.exit();
  } catch (error) {
    console.error(colors.red.inverse("❌ Failed to import data"), error);
    process.exit(1);
  }
};

importData();
