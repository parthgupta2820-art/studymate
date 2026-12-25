import * as courses from "../services/course.service.js";
import * as content from "../services/content.service.js";

export const list = async (req, res) => res.json(await courses.listCourses());
export const get = async (req, res) => res.json(await courses.getCourse(Number(req.params.id)));
export const create = async (req, res) =>
  res.status(201).json(await courses.createCourse(req.user.id, req.body));
export const update = async (req, res) =>
  res.json(await courses.updateCourse(Number(req.params.id), req.body));
export const remove = async (req, res) => {
  await courses.deleteCourse(Number(req.params.id));
  res.status(204).end();
};

export const addItem = async (req, res) =>
  res.status(201).json(await content.addItem(req.params.resource, Number(req.params.id), req.body));
export const editItem = async (req, res) =>
  res.json(await content.editItem(req.params.resource, Number(req.params.id), req.body));
export const removeItem = async (req, res) => {
  await content.removeItem(req.params.resource, Number(req.params.id));
  res.status(204).end();
};
