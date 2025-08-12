import "reflect-metadata";
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import { env } from "./configs/env.configs";
import { errorHandler } from "./middlewares/error.middleware";
import { auth } from "./routes/index.routes";



dotenv.config();
const app=express()
app.use(
  cors({
    origin: [
      env.CLIENT_ORIGIN||""
    ],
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




app.use(errorHandler)
export default app;