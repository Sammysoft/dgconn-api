
import { errorMessage } from "../helpers";
import { jwtVerifyService } from "./auth.service";


type ErrorLike = {
  message: string;
  stack?: string;
};

const isError = (e: unknown): e is ErrorLike => {
  return (
    typeof e === "object" &&
    e !== null &&
    "message" in e &&
    typeof (e as any).message === "string"
  );
};

export const authMiddlewareService = async (
  header: string | undefined,
  res: any
): Promise<any> => {
  header = header?.replace("Bearer ", "");

  if (!header || header === "" || header === null) {
    return errorMessage(400, "No token provided")(res);
  }


  const jwtVerifier = await jwtVerifyService(header);

  if (isError(jwtVerifier)) {
    throw jwtVerifier;
  }

  if (!jwtVerifier) {
    return errorMessage(400, "Authorization Failed")(res);
  }

  return jwtVerifier;
};
