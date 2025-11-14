import { Response } from "express";
import validator from "validator";

// API Response Type
interface ApiResponse<T = any> {
  status_code: number;
  status: boolean;
  message: string;
  data?: T;
  error?: any;
}

// Error Response
export const errorMessage =
  (code = 400, message = "Unknown Error", error: any = {}) =>
  (res: Response | null = null): ApiResponse<null> | false => {
    const response: ApiResponse<null> = {
      status_code: code,
      status: false,
      message,
      error,
    };

    if (!res) return response;
    res.status(code).json(response);
    return false;
  };

// Success Response (generic for flexibility)
export const successMessage =
  (code = 200, message = "Success", data: any) =>
  (res: Response | null = null): ApiResponse<any> | true => {
    const response: ApiResponse<any> = {
      status_code: code,
      status: true,
      message,
      data,
    };

    if (!res) return response;
    res.status(code).json(response);
    return true;
  };

// Email Validator
export const emailValidatorHelper = (email: string, res: Response) => {
  if (!validator.isEmail(email)) {
    return errorMessage(400, "Invalid Email Address", {
      email,
      example: "example@example.com",
    })(res);
  }
  return true;
};
