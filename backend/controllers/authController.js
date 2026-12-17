import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const registerUser = async (
  req,
  res
) => {

  try {

    const {
      name,
      email,
      password
    } = req.body;

    // Check existing user

    const existingUser =
      await User.findOne({
        email
      });

    if (existingUser) {

      return res.status(400).json({
        message:
          "User already exists"
      });

    }

    // Hash password

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    // Create user

    const user =
      await User.create({

        name,

        email,

        password:
          hashedPassword

      });

    res.status(201).json({

      message:
       "User Registered Successfully",

      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }

    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Server Error"
    });

  }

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