"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailValidatorHelper = exports.successMessage = exports.errorMessage = void 0;
const validator_1 = __importDefault(require("validator"));
// Error Response
const errorMessage = (code = 400, message = "Unknown Error", error = {}) => (res = null) => {
    const response = {
        status_code: code,
        status: false,
        message,
        error,
    };
    if (!res)
        return response;
    res.status(code).json(response);
    return false;
};
exports.errorMessage = errorMessage;
// Success Response (generic for flexibility)
const successMessage = (code = 200, message = "Success", data) => (res = null) => {
    const response = {
        status_code: code,
        status: true,
        message,
        data,
    };
    if (!res)
        return response;
    res.status(code).json(response);
    return true;
};
exports.successMessage = successMessage;
// Email Validator
const emailValidatorHelper = (email, res) => {
    if (!validator_1.default.isEmail(email)) {
        return (0, exports.errorMessage)(400, "Invalid Email Address", {
            email,
            example: "example@example.com",
        })(res);
    }
    return true;
};
exports.emailValidatorHelper = emailValidatorHelper;
