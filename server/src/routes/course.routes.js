import { Router } from "express";
import * as course from "../controllers/course.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { AppError } from "../utils/AppError.js";

const router = Router();
router.use(requireAuth);
router.param("id", (req, res, next, id) => {
  if (!/^\d{1,9}$/.test(id)) throw new AppError(400, "Invalid id");
  next();
});

router.get("/", course.list);
router.get("/:id", course.get);
router.post("/:id/enroll", requireRole("STUDENT"), course.enroll);

export default router;