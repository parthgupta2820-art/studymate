import * as userService from "../services/user.service.js";

export const updateMe = async (req, res) => {
  res.json(await userService.updateProfile(req.user.id, req.body));
};