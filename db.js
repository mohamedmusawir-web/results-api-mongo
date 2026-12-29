// db.js: connect to MongoDB with Mongoose
import mongoose from "mongoose";

// Part 6: treat any { $operator } that arrives inside a filter as plain data
mongoose.set("sanitizeFilter", true);

export async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000, // give up after 5 seconds
  });
  console.log(`Connected to MongoDB database "${mongoose.connection.name}"`);
}