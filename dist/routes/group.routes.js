"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const group_controller_post_1 = require("../controller/group.controller.post");
const user_middleware_service_1 = require("../services/user.middleware.service");
const router = express_1.default.Router();
router.post('/create', group_controller_post_1.createGroupRequiredController, group_controller_post_1.checkGroupCapCeilingController, group_controller_post_1.createGroupController);
router.put('/join/:groupId', user_middleware_service_1.userMiddleware, group_controller_post_1.joinGroupRequiredController, group_controller_post_1.alreadyJoinController, group_controller_post_1.groupMaxedOutController, group_controller_post_1.joinGroupController);
router.get('/get-all', group_controller_post_1.getGroupsController);
exports.default = router;
