import { Request, Response, NextFunction } from "express";
import { isRequired } from "../utils/isRequired";
import { createJobService, createWalletService, getAllJobsService, getWalletService } from "../services/employer.service";
import { errorMessage, successMessage } from "../helpers";


export const createJobRequiredController = async (req: any, res: Response, next: NextFunction) => {
    const data = {
        title: req.body.title,
        description: req.body.description,
        requirements: req.body.requirements,
        budget: req.body.budget,
        skills: req.body.skills,
        deadline: req.body.deadline,
        tool: req.body.tool,
        account: req?.user
    }

    if (!isRequired(data, res)) return;
    return next()
}

export const createJobController = async (req: any, res: Response) => {
    const data = { account: req.user, ...req.body }
    const job = await createJobService(data, req.user);

    if (job) return successMessage(200, "Job has been created successfully", job)(res);
    if (!job) return errorMessage(400, "Could not create job at this time, please try later", null)(res);
}

export const getAllJobsController = async (req: any, res: Response) => {
    const query = { status: req.query.status };

    const jobs = await getAllJobsService(query);
    if (jobs) return successMessage(200, 'Jobs List', jobs)(res);
    if (!jobs) return errorMessage(400, "Could not get Job Listings", null)(res);
}

export const createWalletRequiredController = async (req: any, res: Response, next: NextFunction) => {
    const data = {
        country: req.body.country,
        accountType: req.body.accountType,
        paymentMethod: req.body.paymentMethod,
        fullName: req.body.fullName,
        bankName: req.body.bankName,
        bankAccountNumber: req.body.bankAccountNumber,
        bankCountry: req.body.bankCountry,
    }

    if (!isRequired(data, res)) return;
    return next();
}

export const createWalletController = async (req: any, res: Response) => {
    const payment = await createWalletService(req.body, req.user);
    if (payment) return successMessage(200, "Wallet Created Successfully", payment)(res)
    if (!payment) return errorMessage(400, "Could not create wallet", null)(res);
}

export const getWalletController = async (req: any, res: Response) => {
    const wallet = await getWalletService(req.user);
    if (wallet) return successMessage(200, "Wallet Details", wallet)(res);
    if (!wallet) return errorMessage(400, "Could not get wallet details, try later", null)(res)
}