import Budget from "../models/Budget.js";

export const listBudgets = async (req, res) => {
  const rows = await Budget.find({ userId: req.user.id }).sort({ month: -1 });
  res.json(rows);
};

export const upsertBudget = async (req, res) => {
  const { month, amount } = req.body;
  const row = await Budget.findOneAndUpdate(
    { userId: req.user.id, month },
    { amount },
    { upsert: true, new: true }
  );
  res.json(row);
};
