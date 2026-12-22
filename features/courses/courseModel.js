import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  courseDescription: { type: String, required: true },
  coursePrice: { type: Number, required: true },
  courseData: { type: Date },
});

const courseModel = mongoose.model("Course", courseSchema);

export default courseModel;