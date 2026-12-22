import express from "express";
import CourseController from "./courseController.js";

const courseRouter = express.Router();
const courseController = CourseController;

courseRouter.get("/courses", (req, res, next) => {
  courseController.getCourses(req, res, next);
});

export default courseRouter;
