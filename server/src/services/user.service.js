import { prisma } from "../config/db.js";

export const updateProfile = (id, { name }) =>
  prisma.user.update({
    where: { id },
    data: { name: name.trim() },
    select: { id: true, name: true, email: true, role: true },
  });