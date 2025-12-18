import mongoose from "mongoose";

const DEFAULT_URI = "mongodb://127.0.0.1:27017/react_blog";

mongoose.set("strictQuery", false);

mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err.message);
});

export async function connectDatabase(uri = process.env.MONGODB_URI || DEFAULT_URI) {
  const connectionUri = uri || DEFAULT_URI;
  await mongoose.connect(connectionUri, {
    serverSelectionTimeoutMS: 5000,
  });
}

export async function disconnectDatabase() {
  await mongoose.connection.close();
}

export default connectDatabase;
