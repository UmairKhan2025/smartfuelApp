import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { listTrips, createTrip } from "../controllers/tripController.js";

const router = Router();
router.use(auth);

router.get("/", asyncHandler(listTrips));
router.post("/", asyncHandler(createTrip));

export default router;
