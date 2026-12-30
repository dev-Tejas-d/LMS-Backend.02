import UserRepository from "./userRepository.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

class UserController {
  constructor() {
    this.userRepository = UserRepository;
  }

  async userRegistration(req, res, next) {
    try {
      console.log(req.body);
      const checkUniqUser = await this.userRepository.getUserByEmail({
        email: req.body.email,
      });

      console.log(req.body);
      if (checkUniqUser) {
        const userError = new Error("User already exist");
        userError.type = "USER_ERROR";
        throw userError;
      }

      const userDetail = req.body;
      const hashPass = await bcrypt.hash(userDetail.password, 10);
      userDetail.password = hashPass;
      const user = await this.userRepository.userRegistration(userDetail);
      res.json(user);
    } catch (err) {
      if ((err.type = "USER_ERROR")) {
        return res.status(400).json({ status: false, message: err.message });
      }
      console.error(err.message);
      next(err);
    }
  }

  async userLogin(req, res, next) {
    try {
      const user = await this.userRepository.getUserByEmail(req.body);

      if (!user) {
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

      res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 1000,
      });

      res.json({ token, success: true, name: user.name, email: user.email, id:user._id });
    } catch (err) {
      if (err.type === "USER_ERROR") {
        return res.status(404).json({ success: false, message: err.message });
      }
      console.error(err.message);
      next(err);
    }
  }

  async getUserProfile(req, res, next) {
    try {
      const user = await this.userRepository.getUserById(req.userId);
      if (!user) {
        const userError = new Error("User not found");
        userError.type = "USER_ERROR";
        throw userError;
      }
      res.status(200).json({ success: true, user });
    } catch (err) {
      if (err.type === "USER_ERROR") {
        return res.status(404).json({ message: err.message });
      }
      console.error(err.message);
      next(err);
    }
  }

  async sendOtp(req, res, next) {
    try {
      const email = req.body.email;
      if (!email) {
        const userError = new Error("Email is required");
        userError.type = "USER_ERROR";
        throw userError;
      }

      const otp = auth.otp.send(email, {
        otpLen: 5, // length of OTP code
        subject: "Account verification",
        text: `Your OTP code is ${auth.otp.code}`,
      });

      res.json({ message: "OTP sent successfully", otp });
    } catch (err) {
      if (err.type === "USER_ERROR") {
        return res.status(400).json({ message: err.message });
      }
      console.error(err.message);
      next(err);
    }
  }

  async verifyOtp(req, res, next) {
    try {
      const email = req.body.email;
      const otp = req.body.otp;

      if (!email || !otp) {
        const userError = new Error("Email and OTP are required");
        userError.type = "USER_ERROR";
        throw userError;
      }

      const isValidOtp = auth.otp.verify(email, otp);
      if (!isValidOtp) {
        const userError = new Error("Invalid OTP");
        userError.type = "USER_ERROR";
        throw userError;
      }

      res.json({ message: "OTP verified successfully" });
    } catch (err) {
      if (err.type === "USER_ERROR") {
        return res.status(400).json({ message: err.message });
      }
      console.error(err.message);
      next(err);
    }
  }

  logout(req, res, next) {
    try {
      res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
      });
      res.status(200).json({ success: true, message: "logged out!" });
    } catch (err) {
      console.log(err);
    }
  }
}

export default new UserController();
