import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  gender: { type: String, enum: ["male", "female", "other"], required: true },
  phone: { type: String, required: true },
  userType: { type: String, enum: ["paid", "unpaid"], default: "unpaid" },
  targetExam: { type: String, enum: ["JEE", "NEET", "UPSC", "CAT", "others"] },
});

const UserModel = mongoose.model("User", userSchema);

export default UserModel;
