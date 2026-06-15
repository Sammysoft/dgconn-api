"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddlewareService = void 0;
const helpers_1 = require("../helpers");
const auth_service_1 = require("./auth.service");
const isError = (e) => {
    return (typeof e === "object" &&
        e !== null &&
        "message" in e &&
        typeof e.message === "string");
};
const authMiddlewareService = async (header, res) => {
    header = header?.replace("Bearer ", "");
    if (!header || header === "" || header === null) {
        return (0, helpers_1.errorMessage)(400, "No token provided")(res);
    }
    const jwtVerifier = await (0, auth_service_1.jwtVerifyService)(header);
    if (isError(jwtVerifier)) {
        throw jwtVerifier;
    }
    if (!jwtVerifier) {
        return (0, helpers_1.errorMessage)(400, "Authorization Failed")(res);
    }
    return jwtVerifier;
};
exports.authMiddlewareService = authMiddlewareService;
