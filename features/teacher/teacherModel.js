import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  speciality: {
    type: String,
    enum: ["math", "physics", "chemistry", "biology", "other"],
  },
  targetExam: { type: String, enum: ["JEE", "NEET", "NDA", "CDS", "other"] },
});

const TeacherModel = mongoose.model("Teacher", teacherSchema);

export default TeacherModel;
