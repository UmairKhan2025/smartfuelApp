const geocode = async (place) => {
  const query = `${place.trim()}, Pakistan`;
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.search = new URLSearchParams({ q: query, format: "jsonv2", limit: "1" });

  const response = await fetch(url, {
    signal: AbortSignal.timeout(10000),
    headers: {
      Accept: "application/json",
      "User-Agent": process.env.ROUTING_USER_AGENT || "SmartFuelOptimizationSystem/1.0"
    }
  });

  if (!response.ok) throw new Error("Location search service is unavailable");
  const results = await response.json();
  if (!results.length) throw new Error(`Could not find location: ${place}`);

  return { lat: Number(results[0].lat), lon: Number(results[0].lon), name: results[0].display_name };
};

export const optimizeTrip = async ({ start, destination, fuelEfficiencyKmPerLiter, crisisMode }) => {
  if (!start?.trim() || !destination?.trim()) throw new Error("Start and destination are required");
  if (!fuelEfficiencyKmPerLiter || fuelEfficiencyKmPerLiter <= 0) throw new Error("Vehicle fuel efficiency must be greater than zero");

  let startLocation;
  let destinationLocation;
  try {
    [startLocation, destinationLocation] = await Promise.all([geocode(start), geocode(destination)]);
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      throw new Error("Location search timed out. Please try again.");
    }
    throw error;
  }
  const routeUrl = `https://router.project-osrm.org/route/v1/driving/${startLocation.lon},${startLocation.lat};${destinationLocation.lon},${destinationLocation.lat}`;
  let routeResponse;
  try {
    routeResponse = await fetch(`${routeUrl}?overview=false&steps=false`, { signal: AbortSignal.timeout(10000) });
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      throw new Error("Route calculation timed out. Please try again.");
    }
    throw new Error("Route service is unavailable");
  }
  if (!routeResponse.ok) throw new Error("Route service is unavailable");

  const routeData = await routeResponse.json();
  const calculatedRoute = routeData.routes?.[0];
  if (!calculatedRoute) throw new Error("Could not calculate a driving route for these locations");

  const optimizedDistanceKm = Number((calculatedRoute.distance / 1000).toFixed(2));
  const estimatedFuelLiters = Number((optimizedDistanceKm / fuelEfficiencyKmPerLiter).toFixed(2));
  const estimatedTravelTimeMinutes = Math.max(1, Math.round(calculatedRoute.duration / 60));

  const crisisRecommendation = crisisMode
    ? "Combine errands in one route, avoid idle trips, and prioritize essential travel only."
    : "No crisis constraints active. Route optimized for normal fuel efficiency.";

  const route = {
    points: [
      { label: "Start", name: start.trim() },
      { label: "Destination", name: destination.trim() }
    ]
  };

  return { optimizedDistanceKm, estimatedFuelLiters, estimatedTravelTimeMinutes, crisisRecommendation, route };
};
