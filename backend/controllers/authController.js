import User from "../models/User.js";

export const registerUser = async (
  req,
  res
) => {

  res.json({
    message:
      "Register Controller Working"
  });

};

export const loginUser = async (
  req,
  res
) => {

  res.json({
    message:
      "Login Controller Working"
  });

};