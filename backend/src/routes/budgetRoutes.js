import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { listBudgets, upsertBudget } from "../controllers/budgetController.js";

const router = Router();
router.use(auth);

router.get("/", listBudgets);
router.post("/", upsertBudget);

export default router;
