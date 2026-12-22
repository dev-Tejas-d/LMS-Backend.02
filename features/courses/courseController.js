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
}

export default new CourseController();
