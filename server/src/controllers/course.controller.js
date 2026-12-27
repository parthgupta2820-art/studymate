import * as courses from "../services/course.service.js";

export const list = async (req, res) => res.json(await courses.listPublished(req.user.id));
export const enroll = async (req, res) =>
  res.status(201).json(await courses.enroll(req.user.id, Number(req.params.id)));
export const get = async (req, res) => res.json(await courses.getPublished(Number(req.params.id)));