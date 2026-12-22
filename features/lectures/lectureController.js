import LectureRepository from "./lectureRepository";

class LectureController {
  constructor() {
    this.lectureRepo = LectureRepository;
  }

  async getCourseLecture(req, res, next) {
    try {
      const { courseId, lectureId } = req.body;
      const courseLecRes = await this.lectureRepo.getCourseLecture({
        courseId,
        lectureId,
      });
      if (!courseLecRes) {
        const err = new Error("No lecture in this course");
        err.type = "APP_ERROR";
      }
    } catch (err) {
        if(err.type == "APP_ERROR"){
            res.status(400).json({success:false, message:"Lecture are not added to this course yet"})
        }
      console.log(err);
    }
  }
}
