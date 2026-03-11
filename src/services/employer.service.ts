
import { AccountModel } from "../models/accountModel";
import { ApplicationModel, IApplication } from "../models/applicationModel";
import { JobModel } from "../models/jobModel";
import { IPayment, PaymentModel } from "../models/paymentModel";


/**
 * Employer Service to handle employer registration and related operations.
 * @param {Object} data - The employer data to be processed.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>} - Returns a promise that resolves when the operation is complete.
 */

interface JobEmployer {
    title?: string,
    description: string,
    requirements: string,
    budget: string,
    skills: string,
    deadline: Date,
    tool: string
}

export const createJobService = async (data: JobEmployer, userId: string) => {
    try {
        const { description, title, requirements, budget, skills, deadline, tool } = data

        const jobPayload = {
            description, title, requirements, budget, skills, deadline, tool
        }

        const job = new JobModel({
            ...jobPayload,
            account: userId
        });

        await job.save();

        return job;

    } catch (error) {
        console.log(error);
        return false
    }
}

export const getAllJobsService = async (query: any) => {
    try {
        const job = await JobModel.find(query).populate({ path: 'account', select: 'fullname email role phonenumber profile' });
        return job
    } catch (error) {
        console.log(error);
        return false
    }
}



export const createWalletService = async (data: IPayment, userId: any) => {
    try {
        const payment = new PaymentModel({
            ...data,
            account: userId
        });

        await payment.save();

        await AccountModel.findByIdAndUpdate(userId, { $set: { payment: payment._id } }, { new: true })

        return payment;

    } catch (error) {
        console.log(error);
        return false
    }
}

export const getWalletService = async (userId: string) => {
    try {
        const wallet = await PaymentModel.findOne({ account: userId });
        return wallet
    } catch (error) {
        console.log(error);
        return false
    }
}

export const createApplicationService = async (data: IApplication, userId: string) => {
    try {
        const application = new ApplicationModel({
            ...data,
            account: userId
        });
        await application.save();



    } catch (error) {
        console.log(error);
        return false
    }
}