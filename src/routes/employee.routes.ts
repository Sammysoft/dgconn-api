import express from 'express';
import { userMiddleware } from '../services/user.middleware.service';
import { AddWidgetController, LoadDashboardFeedController } from '../controller/employee.controller.post';

const router = express.Router();

router.post("/profile/widget", userMiddleware, AddWidgetController);
router.get('/dashboard/load', userMiddleware, LoadDashboardFeedController)


export default router;