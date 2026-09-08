import Trip from "../models/Trip.js";
import Vehicle from "../models/Vehicle.js";
import { optimizeTrip } from "../services/tripService.js";

export const listTrips = async (req, res) => {
  const data = await Trip.find({ userId: req.user.id }).populate("vehicleId", "name").sort({ createdAt: -1 });
  res.json(data);
};

export const createTrip = async (req, res) => {
  const { vehicleId, start, destination, crisisMode } = req.body;
  const vehicle = await Vehicle.findOne({ _id: vehicleId, userId: req.user.id });
  if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

  const calc = await optimizeTrip({ start, destination, fuelEfficiencyKmPerLiter: vehicle.fuelEfficiencyKmPerLiter, crisisMode: !!crisisMode });

  const trip = await Trip.create({
    userId: req.user.id,
    vehicleId,
    start,
    destination,
    distanceKm: calc.optimizedDistanceKm,
    estimatedFuelLiters: calc.estimatedFuelLiters,
    estimatedTravelTimeMinutes: calc.estimatedTravelTimeMinutes,
    crisisRecommendation: calc.crisisRecommendation,
    optimized: true
  });

  res.status(201).json({ trip, route: calc.route });
};
