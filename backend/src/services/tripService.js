const pseudoDistance = (from, to) => {
  const score = Math.abs((from || "").length - (to || "").length) + ((from || "").length + (to || "").length) / 3;
  return Math.max(3, Math.round(score));
};

export const optimizeTrip = ({ start, destination, fuelEfficiencyKmPerLiter, crisisMode }) => {
  const distanceKm = pseudoDistance(start, destination);
  const optimizedDistanceKm = Number((distanceKm * 0.88).toFixed(2));
  const estimatedFuelLiters = Number((optimizedDistanceKm / fuelEfficiencyKmPerLiter).toFixed(2));
  const estimatedTravelTimeMinutes = Math.round((optimizedDistanceKm / 42) * 60);

  const crisisRecommendation = crisisMode
    ? "Combine errands in one route, avoid idle trips, and prioritize essential travel only."
    : "No crisis constraints active. Route optimized for normal fuel efficiency.";

  const route = {
    points: [
      { label: "Start", name: start },
      { label: "Waypoint", name: "Optimized connector" },
      { label: "Destination", name: destination }
    ]
  };

  return { optimizedDistanceKm, estimatedFuelLiters, estimatedTravelTimeMinutes, crisisRecommendation, route };
};
