import courseModel from "./courseModel.js";

class CourseRepository {
  async addCourse(data) {
    const newCourse = new courseModel();
    await newCourse.save();

    return newCourse;
  }

  async deleteCourse(id) {
    const course = await courseModel.findByIdAndDelete(id);
    return course;
  }

  async updateCourse(courseDetail) {
    const course = await courseModel.findByIdAndUpdate(courseDetail.id);
    return course;
  }

  async getCourses() {
    const courses = await courseModel.find();

    return courses;
  }

  async getCourse(id){
    const course = await courseModel.findById(id);

    return course;
  }
}

export default new CourseRepository();
