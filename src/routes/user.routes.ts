import express from 'express';
import { createProfileRequiredController, createProfileController, updateProfileController, getProfileController } from '../controller/user.controller.post';
import { userMiddleware } from '../services/user.middleware.service';

const router = express.Router();

router.post('/profile/create', createProfileRequiredController, createProfileController);

router.put('/profile/update', userMiddleware, updateProfileController);

router.get('/profile/get', userMiddleware, getProfileController)

export default router;