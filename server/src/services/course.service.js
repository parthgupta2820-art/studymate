import { prisma } from "../config/db.js";
import { AppError } from "../utils/AppError.js";

export const listCourses = () =>
  prisma.course.findMany({
    include: { _count: { select: { chapters: true } } },
    orderBy: { id: "desc" },
  });

export const getCourse = async (id) => {
  const course = await prisma.course.findUnique({
    where: { id },
    include: { chapters: { orderBy: { position: "asc" } }, assignments: true, timings: true },
  });
  if (!course) throw new AppError(404, "Course not found");
  return course;
};

export const createCourse = (adminId, { title, description }) =>
  prisma.course.create({
    data: { title: title.trim(), description: description.trim(), status: "PUBLISHED", createdById: adminId },
  });

export const updateCourse = (id, { title, description }) =>
  prisma.course.update({
    where: { id },
    data: { title: title?.trim(), description: description?.trim() },
  });

export const deleteCourse = (id) => prisma.course.delete({ where: { id } });

export const listPublished = async (userId) => {
  const courses = await prisma.course.findMany({
    where: { status: "PUBLISHED" },
    select: {
      id: true, title: true, description: true,
      _count: { select: { chapters: true } },
      enrollments: { where: { userId }, select: { userId: true } },
    },
    orderBy: { title: "asc" },
  });
  return courses.map(({ enrollments, ...course }) => ({ ...course, enrolled: enrollments.length > 0 }));
};

export const getPublished = async (id) => {
  const course = await getCourse(id);
  if (course.status !== "PUBLISHED") throw new AppError(404, "Course not found");
  return course;
};

export const enroll = async (userId, courseId) => {
  await getPublished(courseId);
  try {
    return await prisma.enrollment.create({ data: { userId, courseId } });
  } catch (err) {
    if (err.code === "P2002") throw new AppError(409, "Already enrolled");
    throw err;
  }
};