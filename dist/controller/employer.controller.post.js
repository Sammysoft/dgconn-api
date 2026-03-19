"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWalletController = exports.createWalletController = exports.createWalletRequiredController = exports.getAllJobsController = exports.createJobController = exports.createJobRequiredController = void 0;
const isRequired_1 = require("../utils/isRequired");
const employer_service_1 = require("../services/employer.service");
const helpers_1 = require("../helpers");
const createJobRequiredController = async (req, res, next) => {
    const data = {
        title: req.body.title,
        description: req.body.description,
        requirements: req.body.requirements,
        budget: req.body.budget,
        skills: req.body.skills,
        deadline: req.body.deadline,
        tool: req.body.tool,
        account: req?.user
    };
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    return next();
};
exports.createJobRequiredController = createJobRequiredController;
const createJobController = async (req, res) => {
    const data = { account: req.user, ...req.body };
    const job = await (0, employer_service_1.createJobService)(data, req.user);
    if (job)
        return (0, helpers_1.successMessage)(200, "Job has been created successfully", job)(res);
    if (!job)
        return (0, helpers_1.errorMessage)(400, "Could not create job at this time, please try later", null)(res);
};
exports.createJobController = createJobController;
const getAllJobsController = async (req, res) => {
    const query = { status: req.query.status };
    const jobs = await (0, employer_service_1.getAllJobsService)(query);
    if (jobs)
        return (0, helpers_1.successMessage)(200, 'Jobs List', jobs)(res);
    if (!jobs)
        return (0, helpers_1.errorMessage)(400, "Could not get Job Listings", null)(res);
};
exports.getAllJobsController = getAllJobsController;
const createWalletRequiredController = async (req, res, next) => {
    const data = {
        country: req.body.country,
        accountType: req.body.accountType,
        paymentMethod: req.body.paymentMethod,
        fullName: req.body.fullName,
        bankName: req.body.bankName,
        bankAccountNumber: req.body.bankAccountNumber,
        bankCountry: req.body.bankCountry,
    };
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    return next();
};
exports.createWalletRequiredController = createWalletRequiredController;
const createWalletController = async (req, res) => {
    const payment = await (0, employer_service_1.createWalletService)(req.body, req.user);
    if (payment)
        return (0, helpers_1.successMessage)(200, "Wallet Created Successfully", payment)(res);
    if (!payment)
        return (0, helpers_1.errorMessage)(400, "Could not create wallet", null)(res);
};
exports.createWalletController = createWalletController;
const getWalletController = async (req, res) => {
    const wallet = await (0, employer_service_1.getWalletService)(req.user);
    if (wallet)
        return (0, helpers_1.successMessage)(200, "Wallet Details", wallet)(res);
    if (!wallet)
        return (0, helpers_1.errorMessage)(400, "Could not get wallet details, try later", null)(res);
};
exports.getWalletController = getWalletController;
