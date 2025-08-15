import { env } from "../configs/env.configs";
import { Response } from "express";

export function setCookie(res: Response, refreshToken: string) {

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: env.NODE_ENV === 'PRODUCTION',
        maxAge: 7 * 24 * 60 * 60 * 1000,
        sameSite: env.NODE_ENV === 'PRODUCTION' ? 'none' : 'strict',
    });
}

export function deleteCookie(res: Response) {
    res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'PRODUCTION',
        sameSite: env.NODE_ENV === 'PRODUCTION' ? 'none' : 'strict'
    })
}