"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_controller_post_1 = require("../controller/auth.controller.post");
const auth_controller_post_2 = require("../controller/auth.controller.post");
const router = express_1.default.Router();
router.post('/login', auth_controller_post_2.authLoginRequiredController, auth_controller_post_2.authLoginAccountController);
router.post('/onboard', auth_controller_post_1.authRegisterRequiredController, auth_controller_post_1.authRegisterAccountController);
router.post('/verify', auth_controller_post_1.authVerifyEmailRequiredController, auth_controller_post_1.authVerifyEmailController);
exports.default = router;
