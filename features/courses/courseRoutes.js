import express from "express";
import CourseController from "./courseController.js";
import LectureController from "../lectures/lectureController.js";

const courseRouter = express.Router();
const courseController = CourseController;
const lectureController = LectureController;

courseRouter.get("/courses", (req, res, next) => {
  courseController.getCourses(req, res, next);
});

courseRouter.get("/getcourse/:id", (req, res, next)=>{
  courseController.getCourse(req, res, next)
})

courseRouter.get("/courseLecture/:courseId", (req, res, next)=>{
  lectureController.getCourseLecture(req, res, next)
})

export default courseRouter;
