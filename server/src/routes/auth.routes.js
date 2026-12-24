import { Router } from "express";
import { signup, login, me } from "../controllers/auth.controller.js";
import { validateSignup, validateLogin } from "../middleware/validate.js";
import { requireAuth, requireRole } from "../middleware/auth.js";


const router = Router();
router.post("/signup", validateSignup, signup);
router.post("/login", validateLogin, login);
router.get("/me", requireAuth, me);
//router.get("/admin-check", requireAuth, requireRole("ADMIN"), (req, res) => res.json({ ok: true }));

export default router;