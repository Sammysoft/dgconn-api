"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserByEmailService = exports.jwtVerifyService = exports.jwtService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
const index_1 = require("../helpers/index");
const accountModel_1 = require("../models/accountModel");
dotenv_1.default.config();
const SECRET_KEY = process.env.SECRET_KEY;
if (!SECRET_KEY) {
    throw new Error("SECRET_KEY is not defined in environment variables");
}
const jwtService = (payload, options) => {
    return jsonwebtoken_1.default.sign(payload, SECRET_KEY, options);
};
exports.jwtService = jwtService;
const jwtVerifyService = async (token) => {
    try {
        const decoded = jsonwebtoken_1.default.verify(token, SECRET_KEY);
        return decoded;
    }
    catch (e) {
        console.error("Jwt Verification Failed:", e);
        return false;
    }
};
exports.jwtVerifyService = jwtVerifyService;
const getUserByEmailService = async (email, res, bool = false) => {
    try {
        const user = await accountModel_1.AccountModel.findOne({ email: email });
        if (!user && !bool) {
            return (0, index_1.errorMessage)(400, 'Invalid credentials')(res);
        }
        return user;
    }
    catch (error) {
        console.log('Error in getting user by email: ', error);
        return (0, index_1.errorMessage)(400, 'Error fetching user by email')(res);
    }
};
exports.getUserByEmailService = getUserByEmailService;
