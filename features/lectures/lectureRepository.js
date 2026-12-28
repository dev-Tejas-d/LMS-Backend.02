import lectureModel from "./lectureModel.js";

class LectureRepository{
    async addLecture(details){
        const lecture = new lectureModel(details);
        await lecture.save();

        return lecture;
    }

    async getLecture(lectureId){
        const lecture = await lectureModel.findById(lectureId);

        return lecture;
    }

    async deleteLecture(lectureId){
        const lecture = await lectureModel.findByIdAndDelete(lectureId);
        return lecture;
    }

    async getCourseLecture({courseId}){
        const lecture = await lectureModel.find({courseId});
        return lecture;
    }
}
export default new LectureRepository