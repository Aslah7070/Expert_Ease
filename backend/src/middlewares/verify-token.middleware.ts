import { Request, Response, NextFunction } from "express";
import { HttpResponse } from "../constants/http.response";
import { HttpStatus } from "../constants/http.status";
import { createHttpError } from "../utils/httpError.utils";
// import { injectable } from "tsyringe";
import { JwtService } from "../services/implementation/jwt.service"; 
import { IPayload } from "../interfaces/jwt.interface";


export class AuthMiddleware {
  constructor(private jwtService: JwtService) {}

  public handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;
          console.log("auth",authHeader)
      if (!authHeader || !authHeader.startsWith("Bearer")) {
  return next(createHttpError(HttpStatus.UNAUTHORIZED, HttpResponse.NO_TOKENS));
      }
       

      const token = authHeader.split(" ")[1];
      if (!token) { 
     
  return next(createHttpError(HttpStatus.UNAUTHORIZED, HttpResponse.NO_TOKENS));

      }
      const payload = (await this.jwtService.verifyJwtToken(token)) as IPayload;
        console.log("payload",payload)
      req.headers["x-user-payload"] = JSON.stringify(payload);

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
