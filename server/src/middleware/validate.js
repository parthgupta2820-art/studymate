import { AppError } from "../utils/AppError.js";

export const validateSignup = (req, res, next) => {
  const { name, email, password } = req.body ?? {};

  if (typeof name !== "string" || !name.trim())
    throw new AppError(400, "Name is required");
  if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email))
    throw new AppError(400, "Valid email is required");
  if (typeof password !== "string" || password.length < 8 || password.length > 72)
    throw new AppError(400, "Password must be 8 to 72 characters");

  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string" || !email || !password)
    throw new AppError(400, "Email and password are required");

  next();
};

export const validateProfile = (req, res, next) => {
  const { name } = req.body ?? {};

  if (typeof name !== "string" || !name.trim())
    throw new AppError(400, "Name is required");

  next();
};