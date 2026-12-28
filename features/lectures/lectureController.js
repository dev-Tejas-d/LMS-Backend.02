import LectureRepository from "./lectureRepository.js";

class LectureController {
  constructor() {
    this.lectureRepo = LectureRepository;
  }

  async getCourseLecture(req, res, next) {
    try {
      const { courseId } = req.params;
      const courseLecRes = await this.lectureRepo.getCourseLecture({
        courseId
      });
      if (!courseLecRes) {
        const err = new Error("No lecture in this course");
        err.type = "APP_ERROR";
      }
      res.status(200).json({success:true, message:"lecture fetched successfully", data:courseLecRes})
    } catch (err) {
        if(err.type == "APP_ERROR"){
            res.status(400).json({success:false, message:"Lecture are not added to this course yet"})
        }
      console.log(err);
    }
  }
}


export default new LectureController;