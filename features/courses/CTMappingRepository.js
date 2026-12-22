import CTModel from "./courseTutorMapModel";

class CTMappingRepository {
  async addCT({ courseId, tutorId }) {
    const newCTM = new CTModel({ courseId, tutorId });
    await newCTM.save();

    return newCTM;
  }
}
