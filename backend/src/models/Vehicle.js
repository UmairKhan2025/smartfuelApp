import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    type: { type: String, default: "Car" },
    fuelEfficiencyKmPerLiter: { type: Number, required: true },
    tankCapacityLiters: { type: Number, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Vehicle", vehicleSchema);
