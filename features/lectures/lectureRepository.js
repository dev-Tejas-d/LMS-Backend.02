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

    async getCourseLecture({lectureid, courseId}){
        const lecture = await lectureModel.findById({_id:lectureid, courseId});
        return lecture;
    }
}
export default new LectureRepository