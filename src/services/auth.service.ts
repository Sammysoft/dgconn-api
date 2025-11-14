
import jwt, { SignOptions, JwtPayload } from "jsonwebtoken";
import { Response } from "express";
import dotenv from "dotenv";
import { errorMessage } from "../helpers/index";
import { AccountModel } from "../models/accountModel";

dotenv.config();

const SECRET_KEY = process.env.SECRET_KEY as string;

if (!SECRET_KEY) {
  throw new Error("SECRET_KEY is not defined in environment variables");
}


export interface JwtCustomPayload extends JwtPayload {
  role?:string;
  email?: string;
  id: string;
}
export interface JwtCustomSignOptions extends SignOptions {
  expiresIn?: number;
  audience?: string;
  issuer?: string;
  subject?: string;
}

export const jwtService = (payload: JwtCustomPayload, options?: SignOptions): string => {
  return jwt.sign(payload, SECRET_KEY, options);
};


export const jwtVerifyService = async (token: string): Promise<JwtCustomPayload | false> => {
  try {
    const decoded = jwt.verify(token, SECRET_KEY) as JwtCustomPayload;
    return decoded;
  } catch (e) {
    console.error("Jwt Verification Failed:", e);
    return false;
  }
};

export const getUserByEmailService = async (email: string, res: Response, bool = false): Promise<any> => {
  try {
    const user = await AccountModel.findOne({ email: email });
    if (!user && !bool) {
      return errorMessage(400, 'Invalid credentials')(res);
    }

    return user;

  } catch (error) {
    console.log('Error in getting user by email: ', error);
    return errorMessage(400, 'Error fetching user by email')(res);
  }
}