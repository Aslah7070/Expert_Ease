import { Request, Response, NextFunction } from "express";
import { HttpResponse } from "../constants/http.response";
import { HttpStatus } from "../constants/http.status";
import { createHttpError } from "../utils/httpError.utils";
// import { injectable } from "tsyringe";
import { JwtService } from "../services/implementation/jwt.service"; 
import { IPayload } from "../interfaces/jwt.interface";
import { inject, injectable } from "tsyringe";
import { UserService } from "../services/implementation/user.service";

@injectable()
export class AuthMiddleware {
  constructor(
        @inject("JwtService") private jwtService: JwtService,
    @inject("UserService") private userService: UserService
  ) {}

  public handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;
       
      if (!authHeader || !authHeader.startsWith("Bearer")) {
  return next(createHttpError(HttpStatus.UNAUTHORIZED, HttpResponse.NO_TOKENS));
      }
       

      const token = authHeader.split(" ")[1];
      if (!token) { 
     
  return next(createHttpError(HttpStatus.UNAUTHORIZED, HttpResponse.NO_TOKENS));

      }
      const payload = (await this.jwtService.verifyJwtToken(token)) as IPayload;
      if(!payload){
          return next(createHttpError(HttpStatus.UNAUTHORIZED, HttpResponse.INVALID_TOKEN));
      }

      const user=await this.userService.me(payload._id)
      console.log("uii",user?.role)
      console.log("uiiw",user&&(payload.role!==user.role))
      if(user&&(payload.role!==user.role)){
          return next(createHttpError(HttpStatus.UNAUTHORIZED, HttpResponse.INVALID_TOKEN));
      }
        console.log("payload",payload)
      req.headers["x-user-payload"] = JSON.stringify(payload) ;

      next();
    } catch (err: any) { 
      if (err.name === "TokenExpiredError") {
      return next(createHttpError(HttpStatus.UNAUTHORIZED, HttpResponse.INVALID_TOKEN));
    } else {
      return next(createHttpError(HttpStatus.FORBIDDEN, HttpResponse.INVALID_TOKEN));
    }
    }
  };
}
