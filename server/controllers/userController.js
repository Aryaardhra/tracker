import userModel from "../models/userModel.js";
import { validateLogin, validateRegistration } from "../utils/authValidation.js";
import { generateAccessToken } from "../utils/generateToken.js";
import logger from "../utils/logger.js";
import bcrypt from "bcryptjs";

//cookie configuration

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
};

export const registerUser = async (req, res, next) => {
  try {
    const { error } = validateRegistration(req.body);

    if (error) {
      logger.warn(`Validation Error: ${error.details[0].message}`);
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const { name, email, password } = req.body;

    const exitingUser = await userModel.findOne({ email });

    if (exitingUser) {
      logger.warn("User already exist");
      return res.status(400).json({
        success: false,
        message: "An account already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });

    logger.info(`Registration successful: ${user.email}`);

    res.status(201).json({
      success: true,
      message: "user created successfully.",
    });
  } catch (error) {
    logger.error(`Register Error: ${error.message}`);
    next(error)
  }
};

export const login = async (req, res, next) => {
  try {
    const { error } = validateLogin(req.body);

    if (error) {
      logger.warn(`Validation Error: ${error.details[0].message}`);
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      logger.warn(`Login failed: ${email}`);
      return res.status(401).json({
        success: false,
        message: "Invalid credentials!",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      logger.warn(`Incorrect Password: ${email}`);
      return res.status(401).json({
        success: false,
        message: "Invalid credentials!",
      });
    }

    const accessToken = generateAccessToken(user);
 
    res.cookie("accessToken", accessToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    logger.info(`Login successful: ${user.email}`);

    return res.status(200).json({
      success: true,
      message: "Login Successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    logger.error(`Login Error : ${error.message}`);
    next(error)
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await userModel.find().select("-password");

    logger.info(`Fetched ${users.length} users`);

    return res.status(200).json({
      success: true,
      message: "fetched all users!",
      users,
    });
  } catch (error) {
    logger.error(`GetAllUsers Error: ${error.message}`);
    next(error)
  }
};

export const getUserData = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.user._id).select("-password");

    if (!user) {
      logger.warn(`User not found: ${req.user._id}`);
      return res.status(400).json({
        success: false,
        message: "User not found.",
      });
    }

    logger.info(`Fetched user profile: ${user.email}`);

    return res.status(200).json({
      success: true,
      message: `Fetched user: ${user.email}`,
      user,
    });
  } catch (error) {
    logger.error(`Get all users Error: ${error.message}`);
    next(error)
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("accessToken", {
      ...cookieOptions,
      maxAge: 3 * 24 * 60 * 60 * 1000,
    });

    logger.info(`Logout successful: ${req.user.email}`);

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    logger.error(`Logout Error: ${error.message}`);
  }
};