import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";

export const requireAuth = (req, res, next) => {
  const [type, token] = (req.headers.authorization || "").split(" ");
  if (type !== "Bearer" || !token) throw new AppError(401, "Login required");

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError(401, "Invalid or expired token");
  }
  next();
};

export const requireRole = (role) => (req, res, next) => {
  if (req.user.role !== role) throw new AppError(403, "Not allowed");
  next();
};