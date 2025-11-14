import express, { Request, Response } from "express";
import {
    authRegisterAccountController,
    authRegisterRequiredController,
    authVerifyEmailController,
    authVerifyEmailRequiredController
} from '../controller/auth.controller.post';
import { authLoginAccountController, authLoginRequiredController } from '../controller/auth.controller.post';
const router = express.Router();


router.post('/login', authLoginRequiredController, authLoginAccountController);
router.post('/onboard', authRegisterRequiredController, authRegisterAccountController);
router.post('/verify', authVerifyEmailRequiredController, authVerifyEmailController)


export default router;