import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { listTrips, createTrip } from "../controllers/tripController.js";

const router = Router();
router.use(auth);

router.get("/", listTrips);
router.post("/", createTrip);

export default router;
