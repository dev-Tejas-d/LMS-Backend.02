import express from "express";
import UserController from "./userController.js";
import jwtAuth from "../middleware/jwtAuth.js";

const userRouter = express.Router();

userRouter.post("/register", async (req, res, next) => {
  UserController.userRegistration(req, res, next);
});

userRouter.post("/login", async (req, res, next) => {
  UserController.userLogin(req, res, next);
});

userRouter.get("/profile", jwtAuth, async (req, res, next) => {
  UserController.getUserProfile(req, res, next);
});

userRouter.post("/send-otp", async (req, res, next) => {
  UserController.sendOtp(req, res, next);
});

userRouter.post("/verify-otp", async (req, res, next) => {
  UserController.verifyOtp(req, res, next);
});

userRouter.post("/logout", jwtAuth, async (req, res, next) => {
  UserController.logout(req, res, next);
});

userRouter.get("/me", jwtAuth, async (req, res, next) => {
  UserController.getUserProfile(req, res, next);
});

export default userRouter;
