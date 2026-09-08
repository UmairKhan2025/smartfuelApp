import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { adminOnly } from "../middleware/admin.js";
import {
  listUsers,
  getUser,
  updateUser,
  deleteUser,
  listAllVehicles,
  updateVehicleAdmin,
  deleteVehicleAdmin
} from "../controllers/adminController.js";

const router = Router();
router.use(auth, adminOnly);

router.get("/users", listUsers);
router.get("/users/:id", getUser);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

router.get("/vehicles", listAllVehicles);
router.put("/vehicles/:id", updateVehicleAdmin);
router.delete("/vehicles/:id", deleteVehicleAdmin);

export default router;
