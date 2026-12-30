import { prisma } from "../config/db.js";
import { AppError } from "../utils/AppError.js";

const award = (tx, userId, sourceType, sourceId, points) =>
  tx.pointRecord.create({ data: { userId, sourceType, sourceId, points } });

const requireEnrollment = async (userId, courseId) => {
  const found = await prisma.enrollment.findFirst({
    where: { userId, courseId, course: { status: "PUBLISHED" } },
  });
  if (!found) throw new AppError(403, "Enrol in this course first");
};

const once = async (create, message) => {
  try {
    return await create();
  } catch (err) {
    if (err.code === "P2002") throw new AppError(409, message);
    throw err;
  }
};

export const completeChapter = async (userId, chapterId) => {
  const chapter = await prisma.chapter.findUnique({ where: { id: chapterId } });
  if (!chapter) throw new AppError(404, "Chapter not found");
  await requireEnrollment(userId, chapter.courseId);
  return once(() => prisma.$transaction(async (tx) => {
    const done = await tx.chapterProgress.create({ data: { userId, chapterId } });
    await award(tx, userId, "CHAPTER", chapterId, 20);
    return done;
  }), "Already completed");
};

export const submitAssignment = async (userId, assignmentId, content) => {
  if (typeof content !== "string" || !content.trim() || content.length > 2000)
    throw new AppError(400, "Add a link or short text");

  const assignment = await prisma.assignment.findUnique({ where: { id: assignmentId } });
  if (!assignment) throw new AppError(404, "Assignment not found");
  await requireEnrollment(userId, assignment.courseId);

  const isLate = new Date() > assignment.deadline;
  return once(() => prisma.$transaction(async (tx) => {
    const sent = await tx.submission.create({ data: { userId, assignmentId, content: content.trim(), isLate } });
    await award(tx, userId, "ASSIGNMENT", assignmentId, isLate ? 10 : 30);
    return sent;
  }), "Already submitted");
};

export const courseProgress = async (userId, courseId) => {
  await requireEnrollment(userId, courseId);
  const [chapters, submissions] = await Promise.all([
    prisma.chapterProgress.findMany({ where: { userId, chapter: { courseId } } }),
    prisma.submission.findMany({ where: { userId, assignment: { courseId } } }),
  ]);
  return { completedChapterIds: chapters.map((c) => c.chapterId), submissions };
};

export const myPoints = async (userId) => {
  const { _sum } = await prisma.pointRecord.aggregate({ where: { userId }, _sum: { points: true } });
  const total = _sum.points ?? 0;
  return { total, level: Math.floor(total / 100) + 1, toNextLevel: 100 - (total % 100) };
};

export const myBadges = async (userId) => {
  const [chapters, onTime, { total }] = await Promise.all([
    prisma.chapterProgress.count({ where: { userId } }),
    prisma.submission.count({ where: { userId, isLate: false } }),
    myPoints(userId),
  ]);

  return [
    { name: "First Step", how: "Complete your first chapter", earned: chapters >= 1 },
    { name: "Bookworm", how: "Complete 5 chapters", earned: chapters >= 5 },
    { name: "On the Dot", how: "Submit an assignment on time", earned: onTime >= 1 },
    { name: "Century", how: "Earn 100 Study Points", earned: total >= 100 },
  ];
};