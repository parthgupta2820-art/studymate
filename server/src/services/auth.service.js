import { prisma } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import { createToken } from "../utils/token.js";
import { hashPassword, comparePassword } from "../utils/password.js";

export const signup = async ({ name, email, password }) => {
  const passwordHash = await hashPassword(password);
  try {
    const user = await prisma.user.create({
      data: { name: name.trim(), email: email.toLowerCase(), passwordHash },
      select: { id: true, name: true, email: true, role: true },
    });
    return { user, token: createToken(user) };
  } catch (err) {
    if (err.code === "P2002") throw new AppError(409, "Email already registered");
    throw err;
  }
};

export const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });

  if (!user || !(await comparePassword(password, user.passwordHash)))
    throw new AppError(401, "Invalid email or password");

  const { id, name, role } = user;
  return { user: { id, name, email: user.email, role }, token: createToken(user) };
};

export const getMe = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, role: true },
  });
  if (!user) throw new AppError(404, "User not found");
  return user;
};