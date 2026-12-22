import TeacherModel from "./teacherModel.js";

class TeacherRepository {
  async addTeacher(teacherData) {
    const newTeacher = new TeacherModel(teacherData);
    await newTeacher.save();

    return newTeacher;
  }

  async getTeacherByEmailorPhone({ email, phone }) {
    const cred = email ? { email } : { phone };
    const teacher = await TeacherModel.findOne(cred);

    if (!teacher) {
      return null;
    }

    return teacher;
  }
}

export default new TeacherRepository();
