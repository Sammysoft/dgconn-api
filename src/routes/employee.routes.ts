import express from 'express';
import { userMiddleware } from '../services/user.middleware.service';
import { AddWidgetController } from '../controller/employee.controller.post';

const router = express.Router();

router.post("/profile/widget", userMiddleware, AddWidgetController);


export default router;