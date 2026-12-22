import TeacherRepository from "./teacherRepository.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

class TeacherController {
  constructor() {
    this.teacherRepo = TeacherRepository;
  }

  async teacherRegistration(req, res, next) {
    try {
      const teacherData = req.body;
      const email = teacherData.email;

      const teacherVerify = await this.teacherRepo.getTeacherByEmailorPhone({
        email,
      });

      if (teacherVerify) {
        const teahcerErr = new Error("Teacher already exist");
        teahcerErr.type = "USER_ERROR";
        throw teahcerErr;
      }

      const hashPass = await bcrypt.hash(teacherData.password, 10);
      teacherData.password = hashPass;
      const newTeacher = await this.teacherRepo.addTeacher(teacherData);
      if (!newTeacher) {
        const teahcerErr = new Error("Something went wong");
        throw teahcerErr;
      }

      return res
        .status(200)
        .json({ status: true, message: "Teacher added successfully" });
    } catch (err) {
      if (err.type == "USER_ERROR") {
        return res.status(400).json({ message: err.message });
      }
      console.log(err);
      next(err);
    }
  }

  async teacherLogin(req, res, next) {
    try {
      const teacherData = req.body;
      const cred = teacherData.email
        ? { email: teacherData.email }
        : { phone: teacherData.phone };

      const teacherVerify =
        await this.teacherRepo.getTeacherByEmailorPhone(cred);
      if (!teacherVerify) {
        const teacherErr = new Error("User does not exist, please register");
        teacherErr.type = "USER_ERROR";

        throw teacherErr;
      }

      const passValidation = await bcrypt.compare(
        teacherData.password,
        teacherVerify.password,
      );

      if (!passValidation) {
        const teacherErr = new Error("Wrong credentials, Try again!");
        teacherErr.type = "USER_ERROR";
        throw teacherErr;
      }

      const token = jwt.sign(
        { id: teacherVerify._id },
        process.env.JWT_SECRET,
        {
          expiresIn: "1h",
        },
      );

      return res
        .status(200)
        .json({ status: true, message: "Login successful", token });
    } catch (err) {
      if (err.type == "USER_ERROR") {
        return res.status(400).json({ message: err.message });
      }
      console.log(err);
      next(err);
    }
  }
}

export default new TeacherController();
