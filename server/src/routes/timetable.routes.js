import { Router } from "express";
import { prisma } from "../config/db.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, requireRole("STUDENT"), async (req, res) => {
  const courses = await prisma.course.findMany({
    where: { status: "PUBLISHED", enrollments: { some: { userId: req.user.id } } },
    select: {
      title: true,
      timings: { orderBy: { startTime: "asc" } },
      assignments: { where: { deadline: { gte: new Date(Date.now() - 7 * 86400000) } } },
    },
  });

  res.json({
    classes: courses.flatMap((c) => c.timings.map((t) => ({ ...t, course: c.title }))),
    deadlines: courses
      .flatMap((c) => c.assignments.map((a) => ({ ...a, course: c.title })))
      .sort((a, b) => a.deadline - b.deadline),
  });
});

export default router;