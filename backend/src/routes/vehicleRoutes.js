import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { listVehicles, createVehicle, updateVehicle, deleteVehicle } from "../controllers/vehicleController.js";

const router = Router();
router.use(auth);

router.get("/", listVehicles);
router.post("/", createVehicle);
router.put("/:id", updateVehicle);
router.delete("/:id", deleteVehicle);

export default router;
