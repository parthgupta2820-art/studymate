import { Router } from "express";
import * as progress from "../services/progress.service.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { AppError } from "../utils/AppError.js";

const router = Router();
const student = [requireAuth, requireRole("STUDENT")];

router.param("id", (req, res, next, id) => {
  if (!/^\d{1,9}$/.test(id)) throw new AppError(400, "Invalid id");
  next();
});

router.post("/chapters/:id/complete", student, async (req, res) =>
  res.status(201).json(await progress.completeChapter(req.user.id, Number(req.params.id))));

router.post("/assignments/:id/submit", student, async (req, res) =>
  res.status(201).json(await progress.submitAssignment(req.user.id, Number(req.params.id), req.body?.content)));

router.get("/courses/:id/progress", student, async (req, res) =>
  res.json(await progress.courseProgress(req.user.id, Number(req.params.id))));

router.get("/users/me/points", student, async (req, res) =>
  res.json(await progress.myPoints(req.user.id)));

router.get("/users/me/badges", student, async (req, res) =>
  res.json(await progress.myBadges(req.user.id)));

export default router;