import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { signToken } from "../config/jwt.js";

export const register = async (req, res) => {
  const { name, email, contactNumber, password, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Email already exists" });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, contactNumber, password: hashed, role });
  const token = signToken({ id: user._id, role: user.role });

  return res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, contactNumber: user.contactNumber, role: user.role } });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken({ id: user._id, role: user.role });
  return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

export const me = async (req, res) => {
  const user = await User.findById(req.user.id).select("name email contactNumber role createdAt");
  res.json(user);
};

export const updateProfile = async (req, res) => {
  const { name, contactNumber, password } = req.body;
  const updates = { name, contactNumber };
  if (password) updates.password = await bcrypt.hash(password, 10);
  const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select("name email contactNumber role createdAt");
  res.json(user);
};

export const logout = async (_req, res) => {
  // Stateless JWT logout - client should remove token. Endpoint exists for completeness.
  res.json({ message: "Logged out" });
};
