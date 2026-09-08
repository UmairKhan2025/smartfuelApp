import User from "../models/User.js";
import Vehicle from "../models/Vehicle.js";
import bcrypt from "bcryptjs";

export const listUsers = async (_req, res) => {
  const users = await User.find().select("name email contactNumber role createdAt");
  res.json(users);
};

export const getUser = async (req, res) => {
  const user = await User.findById(req.params.id).select("name email contactNumber role createdAt");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

export const updateUser = async (req, res) => {
  const { name, contactNumber, role, password } = req.body;
  const updates = { name, contactNumber, role };
  if (password) updates.password = await bcrypt.hash(password, 10);
  const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select("name email contactNumber role createdAt");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

export const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  await Vehicle.deleteMany({ userId: user._id });
  res.json({ message: "User deleted" });
};

export const listAllVehicles = async (req, res) => {
  const { user, registrationNumber } = req.query;
  const q = {};

  if (registrationNumber) q.registrationNumber = { $regex: registrationNumber, $options: "i" };

  if (user) {
    const trimmedUser = String(user).trim();
    const matchingUsers = await User.find({
      $or: [
        { _id: trimmedUser },
        { name: { $regex: trimmedUser, $options: "i" } },
        { email: { $regex: trimmedUser, $options: "i" } }
      ]
    }).select("_id");

    q.userId = { $in: matchingUsers.map((u) => u._id) };
  }

  const rows = await Vehicle.find(q).populate("userId", "name email");
  res.json(rows);
};

export const updateVehicleAdmin = async (req, res) => {
  const updated = await Vehicle.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: "Vehicle not found" });
  res.json(updated);
};

export const deleteVehicleAdmin = async (req, res) => {
  const deleted = await Vehicle.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "Vehicle not found" });
  res.json({ message: "Vehicle deleted" });
};
