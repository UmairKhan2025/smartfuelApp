import Vehicle from "../models/Vehicle.js";

export const listVehicles = async (req, res) => {
  const data = await Vehicle.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(data);
};

export const createVehicle = async (req, res) => {
  const vehicle = await Vehicle.create({ ...req.body, userId: req.user.id });
  res.status(201).json(vehicle);
};

export const updateVehicle = async (req, res) => {
  const updated = await Vehicle.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: "Vehicle not found" });
  res.json(updated);
};

export const deleteVehicle = async (req, res) => {
  const deleted = await Vehicle.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!deleted) return res.status(404).json({ message: "Vehicle not found" });
  res.json({ message: "Vehicle deleted" });
};
