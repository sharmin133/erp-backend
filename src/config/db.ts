import mongoose from "mongoose";
import { env } from "./env.js";


export const connectDB = async () => {
  try {
    await mongoose.connect(env.DB_URL);

    console.log("DB Connected");
  } catch (error) {
    console.error(" MongoDB Connection Failed");

    console.error(error);

    process.exit(1);
  }
};