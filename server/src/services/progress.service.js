import { prisma } from "../config/db.js";
import { AppError } from "../utils/AppError.js";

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
  return once(() => prisma.chapterProgress.create({ data: { userId, chapterId } }), "Already completed");
};

export const submitAssignment = async (userId, assignmentId, content) => {
  if (typeof content !== "string" || !content.trim() || content.length > 2000)
    throw new AppError(400, "Add a link or short text");

  const assignment = await prisma.assignment.findUnique({ where: { id: assignmentId } });
  if (!assignment) throw new AppError(404, "Assignment not found");
  await requireEnrollment(userId, assignment.courseId);

  const isLate = new Date() > assignment.deadline;
  return once(
    () => prisma.submission.create({ data: { userId, assignmentId, content: content.trim(), isLate } }),
    "Already submitted"
  );
};

export const courseProgress = async (userId, courseId) => {
  await requireEnrollment(userId, courseId);
  const [chapters, submissions] = await Promise.all([
    prisma.chapterProgress.findMany({ where: { userId, chapter: { courseId } } }),
    prisma.submission.findMany({ where: { userId, assignment: { courseId } } }),
  ]);
  return { completedChapterIds: chapters.map((c) => c.chapterId), submissions };
};