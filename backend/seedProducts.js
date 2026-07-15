const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");
const products = require("./config/productsSeed");

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Product.deleteMany();

    console.log("Old products removed");

    await Product.insertMany(products);

    console.log("Products imported successfully");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

seedProducts();