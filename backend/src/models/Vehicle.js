import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    registrationNumber: { type: String, default: "" },
    manufacturer: { type: String, default: "" },
    modelYear: { type: Number, default: null },
    fuelType: { type: String, enum: ["Petrol", "Diesel", "Electric"], default: "Petrol" },
    fuelEfficiencyKmPerLiter: { type: Number, required: true },
    tankCapacityLiters: { type: Number, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Vehicle", vehicleSchema);
