import { Router } from "express";
import * as course from "../controllers/course.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { AppError } from "../utils/AppError.js";

const router = Router();
router.use(requireAuth);
router.param("id", (req, res, next, id) => {
  if (!/^\d{1,9}$/.test(id)) throw new AppError(400, "Invalid id");
  next();
});

router.get("/", course.list);
router.get("/:id", course.get);

export default router;