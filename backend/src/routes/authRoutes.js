import { Router } from "express";
import { register, login, me, updateProfile, logout } from "../controllers/authController.js";
import { auth } from "../middleware/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", auth, me);
router.put("/me", auth, updateProfile);
router.post("/logout", auth, logout);

export default router;
