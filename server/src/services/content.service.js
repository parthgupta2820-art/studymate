import { prisma } from "../config/db.js";
import { AppError } from "../utils/AppError.js";

const check = (ok, message) => {
  if (!ok) throw new AppError(400, message);
};
const text = (value) => typeof value === "string" && value.trim() !== "";
const time = (value) => typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

const resources = {
  chapters: {
    model: "chapter",
    parse: ({ title, position }) => {
      check(text(title), "title is required");
      check(Number.isInteger(position) && position > 0, "position must be a positive number");
      return { title: title.trim(), position };
    },
  },
  assignments: {
    model: "assignment",
    parse: ({ title, deadline }) => {
      check(text(title), "title is required");
      check(text(deadline) && !Number.isNaN(Date.parse(deadline)), "valid deadline is required");
      return { title: title.trim(), deadline: new Date(deadline) };
    },
  },
  timings: {
    model: "classTiming",
    parse: ({ day, startTime, endTime }) => {
      check(Number.isInteger(day) && day >= 1 && day <= 6, "day must be 1 to 6");
      check(time(startTime) && time(endTime) && startTime < endTime, "invalid class time");
      return { day, startTime, endTime };
    },
  },
};

const find = (name) => {
  if (!Object.hasOwn(resources, name)) throw new AppError(404, "Not found");
  return resources[name];
};

export const addItem = (name, courseId, body = {}) => {
  const { model, parse } = find(name);
  return prisma[model].create({ data: { ...parse(body), courseId } });
};

export const editItem = (name, id, body = {}) => {
  const { model, parse } = find(name);
  return prisma[model].update({ where: { id }, data: parse(body) });
};

export const removeItem = (name, id) => prisma[find(name).model].delete({ where: { id } });