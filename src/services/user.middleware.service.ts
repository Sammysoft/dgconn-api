import { NextFunction, Response } from "express";
import { authMiddlewareService } from "./middleware.service";



export const userMiddleware = async (req: any, res: Response, next: NextFunction) => {
    let header = req.headers.authorization;
    let jwtVerifier = await authMiddlewareService(header, res);
    if (!jwtVerifier) return;
    req.user = jwtVerifier.id;
    req.role = jwtVerifier.role;

    return next();
}