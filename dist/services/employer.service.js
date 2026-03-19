"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApplicationService = exports.getWalletService = exports.createWalletService = exports.getAllJobsService = exports.createJobService = void 0;
const accountModel_1 = require("../models/accountModel");
const applicationModel_1 = require("../models/applicationModel");
const jobModel_1 = require("../models/jobModel");
const paymentModel_1 = require("../models/paymentModel");
const createJobService = async (data, userId) => {
    try {
        const { description, title, requirements, budget, skills, deadline, tool } = data;
        const jobPayload = {
            description, title, requirements, budget, skills, deadline, tool
        };
        const job = new jobModel_1.JobModel({
            ...jobPayload,
            account: userId
        });
        await job.save();
        return job;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.createJobService = createJobService;
const getAllJobsService = async (query) => {
    try {
        const job = await jobModel_1.JobModel.find(query).populate({ path: 'account', select: 'fullname email role phonenumber profile' });
        return job;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.getAllJobsService = getAllJobsService;
const createWalletService = async (data, userId) => {
    try {
        const payment = new paymentModel_1.PaymentModel({
            ...data,
            account: userId
        });
        await payment.save();
        await accountModel_1.AccountModel.findByIdAndUpdate(userId, { $set: { payment: payment._id } }, { new: true });
        return payment;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.createWalletService = createWalletService;
const getWalletService = async (userId) => {
    try {
        const wallet = await paymentModel_1.PaymentModel.findOne({ account: userId });
        return wallet;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.getWalletService = getWalletService;
const createApplicationService = async (data, userId) => {
    try {
        const application = new applicationModel_1.ApplicationModel({
            ...data,
            account: userId
        });
        await application.save();
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.createApplicationService = createApplicationService;
