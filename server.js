import express from 'express';
import connectDB from './features/configs/db.js';
import dotenv from 'dotenv';
import userRouter from './features/users/userRoutes.js';

dotenv.config();
const app = express();
const port = 3000;
app.use(express.json());



app.use('/api/users', userRouter);

app.listen(port, () => {
  connectDB();
  console.log(`app listening on port ${port}`);
});