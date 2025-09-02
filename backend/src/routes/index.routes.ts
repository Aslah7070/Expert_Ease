import 'reflect-metadata'
import express from 'express';
import { container } from 'tsyringe';
import { AuthController } from '../controllers/implementation/auth.controller';

const auth = express.Router();



const authController = container.resolve<AuthController>('AuthController');


auth.post('/signup', authController.signup);
// router.post('/verifyOtp', authController.verifyOtp);
auth.post('/login', authController.login);
// router.post('/resendOtp', authController.resendOtp);
auth.post('/forgotPassword', authController.forgotPassword);
auth.post('/resetPassword', authController.resetPassword);
auth.post('/logout', authController.logout);
auth.post("/refresh-token",authController.refreshAccessToken)
auth.get('/verify-token', authController.verifyAccessToken);
export  {auth} 
