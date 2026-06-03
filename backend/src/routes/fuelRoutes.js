import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { listFuelRecords, createFuelRecord, updateFuelRecord, deleteFuelRecord } from "../controllers/fuelController.js";

const router = Router();
router.use(auth);

router.get("/", listFuelRecords);
router.post("/", createFuelRecord);
router.put("/:id", updateFuelRecord);
router.delete("/:id", deleteFuelRecord);

export default router;
