import mongoose from "mongoose";
import dotenv from "dotenv";
import { Products } from './models/productModel.js';
import products from "./products2.json" with { type: "json" };
import dns from 'dns'

dns.setServers(["1.1.1.1","8.8.8.8"]);


dotenv.config();

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    await Products.insertMany(products);

    console.log("50 products added successfully!");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.log("Error:", error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedProducts();