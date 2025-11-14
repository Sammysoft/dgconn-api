"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_post_1 = require("../controller/user.controller.post");
const user_middleware_service_1 = require("../services/user.middleware.service");
const router = express_1.default.Router();
router.post('/profile/create', user_middleware_service_1.userMiddleware, user_controller_post_1.createProfileRequiredController, user_controller_post_1.createProfileController);
router.put('/profile/update', user_middleware_service_1.userMiddleware, user_controller_post_1.updateProfileController);
router.get('/profile/get', user_middleware_service_1.userMiddleware, user_controller_post_1.getProfileController);
exports.default = router;
