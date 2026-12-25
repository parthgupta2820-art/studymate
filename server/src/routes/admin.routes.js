import { Router } from "express";
import * as admin from "../controllers/admin.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validateCourse } from "../middleware/validate.js";
import { AppError } from "../utils/AppError.js";

const router = Router();
router.use(requireAuth, requireRole("ADMIN"));
router.param("id", (req, res, next, id) => {
  if (!/^\d{1,9}$/.test(id)) throw new AppError(400, "Invalid id");
  next();
});

router.get("/courses", admin.list);
router.post("/courses", validateCourse, admin.create);
router.get("/courses/:id", admin.get);
router.patch("/courses/:id", validateCourse, admin.update);
router.delete("/courses/:id", admin.remove);

router.post("/courses/:id/:resource", admin.addItem);
router.patch("/:resource/:id", admin.editItem);
router.delete("/:resource/:id", admin.removeItem);

export default router;