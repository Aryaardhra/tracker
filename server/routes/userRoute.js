import express from "express";
import { getAllUsers, getUserData, login, logout, registerUser } from "../controllers/userController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", login);
userRouter.get("/me", authMiddleware, getUserData);
userRouter.get("/all-users", authMiddleware, getAllUsers);
userRouter.post("/logout", authMiddleware, logout);

export default userRouter;