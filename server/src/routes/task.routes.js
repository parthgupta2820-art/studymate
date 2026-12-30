import { Router } from "express";
import { prisma } from "../config/db.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { AppError } from "../utils/AppError.js";

const router = Router();
router.use(requireAuth, requireRole("STUDENT"));

const parse = ({ title, deadline, isDone } = {}, isEdit) => {
  const data = {};
  if (!isEdit || title !== undefined) {
    if (typeof title !== "string" || !title.trim()) throw new AppError(400, "title is required");
    data.title = title.trim();
  }
  if (!isEdit || deadline !== undefined) {
    if (typeof deadline !== "string" || Number.isNaN(Date.parse(deadline)))
      throw new AppError(400, "valid deadline is required");
    if (Date.parse(deadline) < Date.now() - 60000)
      throw new AppError(400, "deadline cannot be in the past");
    data.deadline = new Date(deadline);
  }
  if (typeof isDone === "boolean") data.isDone = isDone;
  return data;
};

const own = (req) => {
  if (!/^\d{1,9}$/.test(req.params.id)) throw new AppError(400, "Invalid id");
  return { id: Number(req.params.id), userId: req.user.id };
};

router.get("/", async (req, res) =>
  res.json(await prisma.personalAssignment.findMany({ where: { userId: req.user.id }, orderBy: { deadline: "asc" } })));

router.post("/", async (req, res) =>
  res.status(201).json(await prisma.personalAssignment.create({ data: { ...parse(req.body), userId: req.user.id } })));

router.patch("/:id", async (req, res) => {
  const { count } = await prisma.personalAssignment.updateMany({ where: own(req), data: parse(req.body, true) });
  if (!count) throw new AppError(404, "Task not found");
  res.status(204).end();
});

router.delete("/:id", async (req, res) => {
  const { count } = await prisma.personalAssignment.deleteMany({ where: own(req) });
  if (!count) throw new AppError(404, "Task not found");
  res.status(204).end();
});

export default router;