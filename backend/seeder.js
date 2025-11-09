import mongoose from "mongoose";
import dotenv from "dotenv";
import colors from "colors";

import User from "./models/userModel.js";
import Product from "./models/productModel.js";
import Category from "./models/categoryModel.js";
import Order from "./models/orderModel.js";
import connectDB from "./config/db.js";

dotenv.config();

const users = [
  {
    username: "Admin User",
    email: "admin@example.com",
    password: "123456",
    isAdmin: true,
  },
  {
    username: "John Doe",
    email: "john@example.com",
    password: "123456",
  },
  {
    username: "Jane Doe",
    email: "jane@example.com",
    password: "123456",
  },
];

const categories = [
  { name: "Electronics" },
  { name: "Books" },
  { name: "Clothing" },
  { name: "Home" },
];

const products = [
  {
    name: "Smartphone X200",
    image: "https://m.media-amazon.com/images/I/310LAs8L+uL._SL500_.jpg",
    brand: "TechCorp",
    quantity: 50,
    description: "Powerful smartphone with amazing camera",
    price: 699.99,
    countInStock: 25,
  },
  {
    name: "Wireless Headphones Z9",
    image: "https://oechsle.vteximg.com.br/arquivos/ids/15210169/image-df525a9ac9d149ffac2cdbef31fcded6.jpg?v=638280103630300000",
    brand: "SoundMax",
    quantity: 120,
    description: "Noise-cancelling Bluetooth headphones",
    price: 199.99,
    countInStock: 40,
  },
  {
    name: "Coffee Maker Deluxe 3000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT724AU5kKDouKccpmPimdpPKf-LUiUrJs3GA&s",
    brand: "KitchenPro",
    quantity: 80,
    description: "Automatic coffee maker with timer and grinder",
    price: 129.99,
    countInStock: 15,
  },
  {
    name: "Modern Leather Jacket",
    image: "https://i.insider.com/5e398dd95bc79c3e236ae684?width=700",
    brand: "UrbanWear",
    quantity: 30,
    description: "Stylish leather jacket for all seasons",
    price: 249.99,
    countInStock: 10,
  },
  {
    name: "Large LED TV 55\"",
    image: "https://s.alicdn.com/@sc04/kf/H535223464b8d44c89cfc60aae97c2bc0e/OEM-Large-Android-4K-Screen-LED-Smart-TVs-HD-120Hz-43inch-55inch-60inch-65inch-72inch-85inch-Bluetooth-Wifi-for-Hotels.jpg",
    brand: "ViewTech",
    quantity: 20,
    description: "55 inch 4K Ultra HD Smart TV with HDR support",
    price: 799.99,
    countInStock: 8,
  },
];

const importData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.insertMany(users);
    const adminUser = createdUsers[0]._id;

    const createdCategories = await Category.insertMany(categories);

    const sampleProducts = products.map((p) => ({
      ...p,
      category:
        createdCategories[
          Math.floor(Math.random() * createdCategories.length)
        ]._id,
      user: adminUser,
    }));

    await Product.insertMany(sampleProducts);

    console.log(colors.green.inverse("✅ Data Imported!"));
    process.exit();
  } catch (error) {
    console.error(colors.red.inverse(`❌ Error: ${error}`));
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();

    console.log(colors.yellow.inverse("🗑️ Data Destroyed!"));
    process.exit();
  } catch (error) {
    console.error(colors.red.inverse(`❌ Error: ${error}`));
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
