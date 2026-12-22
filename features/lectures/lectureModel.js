import mongoose from "mongoose";

const LectureSchema = new mongoose.Schema({
    Title:{type:String, required:true},
    courseId:{type:mongoose.Schema.Types.ObjectId},
    VideoURL:{type:String}
})

const lectureModel = mongoose.model("Lecture", LectureSchema);
export default lectureModel;