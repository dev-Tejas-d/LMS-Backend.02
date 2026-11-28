import express from 'express';
import UserController from './userController.js';
import jwtAuth from '../middleware/jwtAuth.js';

let userRouter = express.Router();

userRouter.post('/register', async (req, res, next) => {
    UserController.userRegistration(req, res, next);
})

userRouter.get("/login", async (req, res, next) => {
    UserController.userLogin(req, res, next);
})

userRouter.get("/profile", jwtAuth, async (req, res, next) => {
    UserController.getUserProfile(req, res, next);
})

export default userRouter;