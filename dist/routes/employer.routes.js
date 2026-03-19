"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_middleware_service_1 = require("../services/user.middleware.service");
const employer_controller_post_1 = require("../controller/employer.controller.post");
const EmployerRouter = express_1.default.Router();
EmployerRouter.post("/job/create", user_middleware_service_1.userMiddleware, employer_controller_post_1.createJobRequiredController, employer_controller_post_1.createJobController);
EmployerRouter.get('/job/get', user_middleware_service_1.userMiddleware, employer_controller_post_1.getAllJobsController);
EmployerRouter.post('/wallet/create', user_middleware_service_1.userMiddleware, employer_controller_post_1.createWalletRequiredController, employer_controller_post_1.createWalletController);
EmployerRouter.get('/wallet/get', user_middleware_service_1.userMiddleware, employer_controller_post_1.getWalletController);
exports.default = EmployerRouter;
