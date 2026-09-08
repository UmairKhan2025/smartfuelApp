import mongoose from "mongoose";

export const connectDB = async () => {
  const envUri = process.env.MONGO_URI;
  if (envUri) {
    try {
      await mongoose.connect(envUri);
      console.log("Connected to MongoDB via MONGO_URI");
      return;
    } catch (err) {
      console.warn("Failed to connect using MONGO_URI, falling back to in-memory MongoDB:", err.message);
    }
  }

  // fallback to in-memory MongoDB for development
  try {
    const mod = await import("mongodb-memory-server");
    const MongoMemoryServer = mod.MongoMemoryServer || mod.default?.MongoMemoryServer || mod.default;
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    console.warn("Using in-memory MongoDB at", uri);
    await mongoose.connect(uri);
  } catch (err) {
    throw new Error("mongodb-memory-server failed to start: " + err.message);
  }
};
