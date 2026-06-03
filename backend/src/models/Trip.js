import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
    start: { type: String, required: true },
    destination: { type: String, required: true },
    distanceKm: { type: Number, required: true },
    estimatedFuelLiters: { type: Number, required: true },
    estimatedTravelTimeMinutes: { type: Number, required: true },
    optimized: { type: Boolean, default: true },
    crisisRecommendation: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Trip", tripSchema);
