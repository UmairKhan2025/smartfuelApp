import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    contactNumber: { type: String, default: "" },
    password: { type: String, required: true },
    role: { type: String, enum: ["individual", "organizational", "admin"], default: "individual" }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
