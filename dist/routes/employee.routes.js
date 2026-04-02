"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_middleware_service_1 = require("../services/user.middleware.service");
const employee_controller_post_1 = require("../controller/employee.controller.post");
const router = express_1.default.Router();
router.post("/profile/widget", user_middleware_service_1.userMiddleware, employee_controller_post_1.AddWidgetController);
router.get('/dashboard/load', user_middleware_service_1.userMiddleware, employee_controller_post_1.LoadDashboardFeedController);
exports.default = router;
