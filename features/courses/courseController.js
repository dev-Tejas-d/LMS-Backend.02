import { Error } from "mongoose";
import CourseRepository from "./courseRepository.js";

class CourseController {
  constructor() {
    this.courseRepo = CourseRepository;
  }

  async getCourses(req, res, next) {
    try {
      const data = await this.courseRepo.getCourses();
      if (!data) {
        const coursesErr = new Error("Empty Courses!");
        coursesErr.type = "APP_ERROR";
        throw coursesErr;
      }

      res.status(200).json({ success: true, data });
    } catch (err) {
      if (err.type == "APP_ERROR") {
        res.status(402).json({ success: false, message: "empty courses!" });
      }

      console.log(err);
    }
  }

  async getCourse(req, res, next) {
    try {
      const { id } = req.params;
      const course = await this.courseRepo.getCourse(id);
      if (!course) {
        const app_error = new Error("course not found!");
        app_error.type = "APP_ERROR";
        throw app_error;
      }

      res
        .status(200)
        .json({
          success: true,
          message: "course fetched successfully",
          data: course,
        });
    } catch (err) {
      if (err.type == "APP_ERROR") {
        res.status(404).json({ success: false, message: "course not found!" });
      }
      console.log(err);
    }
  }
}

export default new CourseController();
