import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error("Missing MongoDB URI");
    }
    const connectonInstance = await mongoose.connect(uri, { dbname: DB_NAME });
    console.log(
      `MongoDB connected: ${connectonInstance.connection.host}/${DB_NAME}`,
    );
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
