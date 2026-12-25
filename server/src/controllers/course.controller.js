import * as courses from "../services/course.service.js";

export const list = async (req, res) => res.json(await courses.listPublished());
export const get = async (req, res) => res.json(await courses.getPublished(Number(req.params.id)));