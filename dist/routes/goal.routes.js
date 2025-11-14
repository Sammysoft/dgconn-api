"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_middleware_service_1 = require("../services/user.middleware.service");
const goal_controller_post_1 = require("../controller/goal.controller.post");
const router = express_1.default.Router();
router.post('/create', user_middleware_service_1.userMiddleware, goal_controller_post_1.CreateGoalRequiredController, goal_controller_post_1.CreateGoalController);
exports.default = router;
