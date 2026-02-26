import mongoose from 'mongoose';

const connection: { isConnected?: number } = {};

// Add the "export" keyword directly to the function
export async function connectDB() {
  if (connection.isConnected) {
    return;
  }

  try {
    const db = await mongoose.connect(process.env.MONGODB_URI!);
    connection.isConnected = db.connections[0].readyState;
    console.log("Shred Database is live!");
  } catch (error) {
    console.error("Database connection failed:", error);
    throw new Error("Database connection failed"); // Throwing helps the API catch the error
  }
}