import "reflect-metadata";
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import { env } from "./configs/env.configs";
import { errorHandler } from "./middlewares/error.middleware";
import { auth } from "./routes/index.routes";
import { chatbot } from "./routes/user/chatbot.routes";
import { user } from "./routes/user/user.route";
import { expert } from "./routes/expert/expert.routes";



  
dotenv.config();
const allowedOrigins = [
  env.CLIENT_ORIGIN,
  env.CLIENT_ORIGIN_LOCAL
].filter(Boolean)as string[]; 
const app=express()
app.use(
  cors({
    origin:allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(morgan('dev'));
app.use(cookieParser());




app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: false }));


app.use("/api/auth",auth)
app.use("/api/chatbot",chatbot)
app.use("/api/user",user)
app.use("/api/expert",expert)




app.use(errorHandler)
export default app; 