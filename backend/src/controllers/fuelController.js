import FuelRecord from "../models/FuelRecord.js";

export const listFuelRecords = async (req, res) => {
  const data = await FuelRecord.find({ userId: req.user.id }).populate("vehicleId", "name").sort({ date: -1 });
  res.json(data);
};

export const createFuelRecord = async (req, res) => {
  const row = await FuelRecord.create({ ...req.body, userId: req.user.id });
  res.status(201).json(row);
};

export const updateFuelRecord = async (req, res) => {
  const row = await FuelRecord.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, req.body, { new: true });
  if (!row) return res.status(404).json({ message: "Record not found" });
  res.json(row);
};

export const deleteFuelRecord = async (req, res) => {
  const row = await FuelRecord.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!row) return res.status(404).json({ message: "Record not found" });
  res.json({ message: "Fuel record deleted" });
};
