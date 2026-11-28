import UserRepository from "./userRepository.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

class UserController {
  constructor() {
    this.userRepository = UserRepository;
  }

  async userRegistration(req, res, next) {
    try {
      const user = await this.userRepository.userRegistration(req.body);
      res.json(user);
    } catch (err) {
      console.error(err.message);
      next(err);
    }
  }

  async userLogin(req, res, next) {
    try {
      const user = await this.userRepository.getUserByEmail(req.body);

      if(!user){
        const userError = new Error("User not found");
        userError.type = "USER_ERROR";
        throw userError;
      }
      const isPassWordValid = await bcrypt.compare(
        req.body.password,
        user.password,
      );

      if (!isPassWordValid) {
        const userError = new Error("Invalid credentials");
        userError.type = "USER_ERROR";
        throw userError;
      }

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });

      res.json({ ...user.toObject(), token });
    } catch (err) {
      if(err.type === "USER_ERROR"){
        return res.status(404).json({ message: err.message });
      }
      console.error(err.message);
      next(err);
    }
  }

  async getUserProfile(req, res, next){
    try{

      const user = await this.userRepository.getUserById(req.userId);
      if(!user){
        const userError = new Error("User not found");
        userError.type = "USER_ERROR";
        throw userError;
      }
      res.json(user);
    }catch(err){
      if(err.type === "USER_ERROR"){
        return res.status(404).json({ message: err.message });
      }
      console.error(err.message);
      next(err);
    }
  }
}

export default new UserController();
