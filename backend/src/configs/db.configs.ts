import mongoose from 'mongoose';

import { container } from 'tsyringe';
import { env } from './env.configs';

const MONGO_URI = env.MONGO_URI || 'mongodb://localhost:27017/MainDB';

export const connectDb= async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MainDB connected successfully');
    container.register('MainConnection', { useValue: mongoose.connection });
  } catch (err) {
    console.log('Database connection error:', err);
    throw err; 
  }
};