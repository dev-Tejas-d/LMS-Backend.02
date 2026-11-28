import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    password:{type:String, required:true},
    role:{type:String, enum:["admin","user", "teacher"], default:"user"},
    gender:{type:String, enum:["male","female","other"], required:true},
    phone:{type:String, required:true},
    userType:{type:String, enum:["paid", "unpaid", "others" ], default:"unpaid"},
    subject:{type:String, enum:["maths", "science", "english", "history", "geography", "others"]},
    targetExam:{type:String, enum:["JEE", "NEET", "UPSC", "CAT", "others"]},
})

const UserModel = mongoose.model("User", userSchema);

export default UserModel;