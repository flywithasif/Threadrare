import mongoose from "mongoose";

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn("WARNING: MONGODB_URI is not configured.");
    return false;
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected successfully.");

  return true;
};
