import FuelRecord from "../models/FuelRecord.js";
import Trip from "../models/Trip.js";
import Budget from "../models/Budget.js";

export const dashboard = async (req, res) => {
  const userId = req.user.id;
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  const [fuelRows, trips, budget] = await Promise.all([
    FuelRecord.find({ userId }),
    Trip.find({ userId }).populate("vehicleId", "name"),
    Budget.findOne({ userId, month })
  ]);

  const totalCost = fuelRows.reduce((s, r) => s + r.cost, 0);
  const totalLiters = fuelRows.reduce((s, r) => s + r.quantityLiters, 0);
  const thisMonthCost = fuelRows
    .filter((r) => `${r.date.getFullYear()}-${String(r.date.getMonth() + 1).padStart(2, "0")}` === month)
    .reduce((s, r) => s + r.cost, 0);

  const perVehicle = {};
  trips.forEach((t) => {
    const key = t.vehicleId?.name || "Unknown";
    perVehicle[key] = (perVehicle[key] || 0) + t.estimatedFuelLiters;
  });

  const alerts = [];
  if (budget && thisMonthCost > budget.amount) alerts.push("Monthly fuel budget exceeded.");
  if (trips.some((t) => t.estimatedFuelLiters > 10)) alerts.push("One or more trips are fuel intensive.");

  res.json({
    totals: { totalCost, totalLiters, tripCount: trips.length },
    budget: budget ? { month: budget.month, amount: budget.amount, spent: thisMonthCost } : null,
    charts: {
      perVehicle,
      monthlyCost: [{ month, cost: thisMonthCost }]
    },
    alerts
  });
};
