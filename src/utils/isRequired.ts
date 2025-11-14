import { Response } from "express";
import { errorMessage } from "../helpers/index";

export const isRequired = (
  data: Record<string, any>,
  res: Response
): any | Response => {
  const error: Record<string, string> = {};

  for (const key of Object.keys(data)) {
    if (data[key] === "" || typeof data[key] === "undefined") {
      error[key] = "Is Required";
    }
  }

  if (Object.keys(error).length > 0) {
    return errorMessage(400, "Invalid Body Parameters", error)(res);
  }

  return true;
};
