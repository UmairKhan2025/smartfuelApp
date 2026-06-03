import mongoose from "mongoose";

const fuelRecordSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
    date: { type: Date, required: true },
    quantityLiters: { type: Number, required: true },
    cost: { type: Number, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("FuelRecord", fuelRecordSchema);
