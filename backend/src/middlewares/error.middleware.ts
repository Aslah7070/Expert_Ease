// import { Request, Response, NextFunction } from 'express';

// export const errorHandler = (
//   err: any,
//   req: Request,
//   res: Response,
//   next: NextFunction
// ): void => {
//   console.error('Error:', err.message || err);
//   console.error('Error:', err.status || "no status");

//   const statusCode = err.status || 500;
//   const message = err.message || 'Internal Server Error';
//   if (message == 'Invalid Token') {
//     res.clearCookie('accessToken', { httpOnly: true, secure: false });
//     res.clearCookie('refreshToken', { httpOnly: false, secure: false });
//   }

//   res.status(statusCode).json({
//     success: false,
//     message,
//   });
// };


import {Request, Response, NextFunction} from "express";


import { HttpStatus } from "../constants/http.status";
import { HttpError } from "../utils/httpError.utils";
import { HttpResponse } from "../constants/http.response";

export const errorHandler = (
    err: HttpError | Error,
    _req: Request,
    res: Response,
    /* eslint-disable-next-line */
    _next: NextFunction
) => {
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string = HttpResponse.SERVER_ERROR;

    if (err instanceof HttpError) {
        statusCode = err.statusCode;
        message = err.message;
    } else {
        console.log("Unhandled", err);
    }

    res.status(statusCode).json({error: message});
};