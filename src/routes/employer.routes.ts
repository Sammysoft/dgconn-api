import express from 'express';
import { userMiddleware } from '../services/user.middleware.service';
import { createJobController, createJobRequiredController, createWalletController, createWalletRequiredController, getAllJobsController, getWalletController } from '../controller/employer.controller.post';

const EmployerRouter = express.Router();

EmployerRouter.post("/job/create", userMiddleware, createJobRequiredController, createJobController);

EmployerRouter.get('/job/get', userMiddleware, getAllJobsController);

EmployerRouter.post('/wallet/create', userMiddleware, createWalletRequiredController, createWalletController)

EmployerRouter.get('/wallet/get', userMiddleware, getWalletController);


export default EmployerRouter;