import { RequestHandler } from "express";
import { injectable, inject } from "tsyringe";
import { HttpStatus } from "../../constants/http.status";
import { HttpResponse } from "../../constants/http.response";
import { AuthService } from "../../services/implementation/auth.service";
import { setCookie } from "../../utils/cookies.utils";
@injectable()
export class AuthController {
  constructor(@inject("AuthService") private authService: AuthService) {}

  signup: RequestHandler = async (req, res, next) => {
    try {
      const data = req.body;
      const registeredMail = await this.authService.signup(data);

      if (registeredMail) {
        console.log(registeredMail.accessToken)
        if(registeredMail.refreshToken){
          setCookie(res,registeredMail.refreshToken)
        }
        res.status(HttpStatus.CREATED).json({
          success: true,
          message: HttpResponse.SIGNUP_SUCCESS,
          registeredMail,
        });

        
      } else {
        res.status(HttpStatus.BAD_REQUEST).json({
          success: false,
          message: HttpResponse.USER_ALREADY_EXISTS,
        });


      }
    } catch (error) {
      next(error);
    }
  };
  login: RequestHandler = async (req, res, next) => {
    try {
      const { email, password, type } = req.body;
    const loginResponse = await this.authService.login(email, password, type);
    if (loginResponse) {
        if(loginResponse.refreshToken){
         
          setCookie(res,loginResponse.refreshToken)
        }
      res.status(HttpStatus.OK).json({
        success: true,
        message: HttpResponse.LOGIN_SUCCESS,
        user:loginResponse.user,accessToken:loginResponse.accessToken
      });
      
    } else {
      res.status(HttpStatus.NOT_FOUND).json({
        success: false,
        message: HttpResponse.USER_NOT_FOUND,
      });
    }
    } catch (error) {
        next(error)
    }
  };

  googleAuth: RequestHandler = async (req, res, next) => {
    try {
      const { id_token: token } = req.body;

      const { user, accessToken, refreshToken } =
        await this.authService.googleAuth(token);

      setCookie(res, refreshToken);

      console.log("google login success", user);
 
      res.status(HttpStatus.OK).json({
        message: HttpResponse.GOOGLE_LOGIN_SUCCESS,
        user,
        token: accessToken,
      });
    } catch (err) {    
      next(err);
    }
  };

  forgotPassword: RequestHandler = async (req, res, next) => {
    try {
      const { email } = req.body;
      const verifyForgotPassword = await this.authService.verifyForgotPassword(
        email
      );
      res.status(HttpStatus.OK).json(verifyForgotPassword);
    } catch (error) {
      next(error);
    }
  };

  resetPassword: RequestHandler = async (req, res, next) => {
    try {
      const { password, token } = req.body;
      const updateUserPassword = await this.authService.getResetPassword(
        token,
        password
      );
      res.status(HttpStatus.OK).json(updateUserPassword);
    } catch (error) {
      next(error);
    }
  };
  logout: RequestHandler = async (req, res, next) => {
    try {
      res.clearCookie('accessToken');
      res.clearCookie('refreshToken');

      res.status(HttpStatus.OK).json({
        success: true,
        message: HttpResponse.LOGOUT_SUCCESS,
      });
    } catch (error) {
      next(error);
    }
  };
}
