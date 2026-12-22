import express from "express";
import connectDB from "./features/configs/db.js";
import dotenv from "dotenv";
import userRouter from "./features/users/userRoutes.js";
import teachRouter from "./features/teacher/teacherRoutes.js";
import authverify from "auth-verify";
import jwtAuth from "./features/middleware/jwtAuth.js";
import cros from "cors";
import cookieParser from "cookie-parser";
import courseRouter from "./features/courses/courseRoutes.js";

dotenv.config();
const app = express();
const port = 3000;
app.use(express.json());
app.use(cookieParser());

const auth = new authverify();

auth.otp.sender({
  via: "email",
  host: process.env.EMAIL_HOST,
  sender: process.env.EMAIL_USER,
  pass: process.env.EMAIL_PASS,
  port: process.env.EMAIL_PORT,
});

// auth.otp.cooldown("30s");
// auth.otp.resend("user@example.com")
app.use(
  cros({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api/users", userRouter);
app.use("/api/teacher", teachRouter);
app.get("/me", jwtAuth, (req, res, next) => {
  res.json({ success: true });
});
app.use("/api/course", courseRouter);

app.listen(port, () => {
  connectDB();
  console.log(`app listening on port ${port}`);
});
