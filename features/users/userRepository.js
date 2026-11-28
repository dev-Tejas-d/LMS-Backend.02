import UserModel from "./userModel.js";
import bcrypt from "bcrypt";

class UserRepository {
  async  userRegistration(userData) {
    // Hash the password before saving
    const hashPassword = await bcrypt.hash(userData.password, 10);
    userData.password = hashPassword;
    
    const user = new UserModel(userData);
    return await user.save();
  }


  async getUserByEmail({email, phone}) {
    let cred = email?{ email }: { phone };
    let user = await UserModel.findOne(cred);
    if(!user){
        return null;
    }

    return user;
  }

  async getUserById(id) {
    return await UserModel.findById(id);
  }

  async updateUser(id, updateData) {
    return await UserModel.findByIdAndUpdate(id, updateData, { new: true });
  }

  async deleteUser(id) {
    return await UserModel.findByIdAndDelete(id);
  }
}

export default new UserRepository();
