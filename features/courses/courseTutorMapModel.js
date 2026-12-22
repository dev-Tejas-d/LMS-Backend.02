import mongoose, { mongo } from "mongoose";

const courseTutorMappingSchema = await mongoose.Schema({
  courseID: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  tutorID: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
});

const CTModel = await mongoose.model(
  "CourseTutorMapping",
  courseTutorMappingSchema,
);
export default CTModel;
