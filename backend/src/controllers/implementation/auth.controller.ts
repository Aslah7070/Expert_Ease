import { RequestHandler } from "express";
import { injectable, inject } from "tsyringe";
import { HttpStatus } from "../../constants/http.status";
import { HttpResponse } from "../../constants/http.response";
import { AuthService } from "../../services/implementation/auth.service";
import { setCookie } from "../../utils/cookies.utils";
import { IPayload } from "../../interfaces/jwt.interface";
import { IUser } from "../../interfaces/user.interface";
import { UserService } from "../../services/implementation/user.service";
import { ExpertService } from "../../services/implementation/expert.service";
import { IExpert } from "../../interfaces/expert.interface";
@injectable()
export class AuthController {
  constructor(
    @inject("AuthService") private authService: AuthService,
    @inject("UserService") private userService: UserService,
    @inject("ExpertService") private expertService: ExpertService,
  ) {}

  signup: RequestHandler = async (req, res, next) => {
    try {
      const data = req.body;
      const registeredMail = await this.authService.signup(data);

      if (registeredMail) {
        if (registeredMail.refreshToken) {
          setCookie(res, registeredMail.refreshToken);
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
      console.log("login", loginResponse);
      if (loginResponse && loginResponse.accessToken) {
        setCookie(res, loginResponse.refreshToken);
        res.status(HttpStatus.OK).json({
          success: true,
          message: HttpResponse.LOGIN_SUCCESS,
          user: loginResponse.user,
          accessToken: loginResponse.accessToken,
        });
      } else {
        res.status(HttpStatus.NOT_FOUND).json({
          success: false,
          message: HttpResponse.USER_NOT_FOUND,
        });
      }
    } catch (error) {
      next(error);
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

      res.clearCookie("accessToken");
      res.clearCookie("refreshToken");

      res.status(HttpStatus.OK).json({
        success: true,
        message: HttpResponse.LOGOUT_SUCCESS,
      });
    } catch (error) {
      next(error);
    }
  };

  verifyAccessToken: RequestHandler = async (req, res, next) => {
    const accessToken = req.cookies;
    const refreshToken = req.cookies.refreshToken;
    console.log("token endu", refreshToken);

    if (!accessToken && !refreshToken) {
      res
        .status(HttpStatus.UNAUTHORIZED)
        .json({ success: false, message: HttpResponse.NO_TOKENS });
      return;
    }

    let decodedToken: IPayload | null = null;
    let newAccessToken: string | null = null;
    if (accessToken) {
      try {
        decodedToken = await this.authService.verifyAccessToken(accessToken);
      } catch {
        if (!refreshToken) {
          res
            .status(HttpStatus.UNAUTHORIZED)
            .json({ success: false, message: HttpResponse.INVALID_REFRESH });
          return;
        }
      }
    }
    if (!decodedToken && refreshToken) {
      try {
        const refreshResult = await this.authService.refreshTokens(
          refreshToken
        );
        newAccessToken = refreshResult.accessToken;
        decodedToken = refreshResult.decodedToken;
      } catch (error) {
        res
          .status(HttpStatus.UNAUTHORIZED)
          .json({ success: false, message: HttpResponse.INVALID_REFRESH });
        return;
      }
    }

    if (!decodedToken) {
      res
        .status(HttpStatus.UNAUTHORIZED)
        .json({ success: false, message: HttpResponse.AUTH_FAILED });
      return;
    }

    try {
      let userData: IUser|IExpert  | null|undefined;
      console.log("decoded", decodedToken);
      switch (decodedToken.role) {
        case "CLIENT":
          userData = await this.userService.getUserByEmail(decodedToken.email);
          break;
        case "DEV":
          userData=await this.expertService.findExpertById(decodedToken._id) 
          break;

        default:
          console.log("her  IAM")
          res.status(403).json({ success: false, message: "Invalid role" });
          return;
      }

      if (!userData) {
        console.log("notee");
        res.status(404).json({ success: false, message: "Not found" });
        return;
      }

      if (userData?.role !== decodedToken.role) {
        console.log("worked")
        res
          .status(HttpStatus.UNAUTHORIZED)
          .json({ success: false, message: HttpResponse.AUTH_FAILED });
        return;
      }
      res.status(200).json({
        success: true,
        user: userData,
      });
    } catch (error) {
      console.log(error);
    }
  };
  refreshAccessToken: RequestHandler = async (req, res, next) => {
    try {
      const { refreshToken } = req.cookies;
      let decodedToken: IPayload | null = null;
      let newAccessToken: string | null = null;
      const refreshResult = await this.authService.refreshTokens(refreshToken);
      newAccessToken = refreshResult.accessToken;
      decodedToken = refreshResult.decodedToken;
      // setCookie(res, newAccessToken)

      res.status(HttpStatus.OK).json({ accessToken: newAccessToken });
    } catch (error) {
      next(error);
    }
  };
}
