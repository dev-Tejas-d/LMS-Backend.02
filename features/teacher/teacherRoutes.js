import express from "express";
import TeacherController from "./teacherController.js";

const teachRouter = express.Router();

teachRouter.post("/registration", (req, res, next) => {
  TeacherController.teacherRegistration(req, res, next);
});

teachRouter.get("/login", (req, res, next) => {
  TeacherController.teacherLogin(req, res, next);
});

export default teachRouter;
