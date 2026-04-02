"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadDashboardFeedService = exports.applyForJob = exports.addWidgetService = void 0;
const profileModel_1 = require("../models/profileModel");
const addWidgetService = async (req, payload) => {
    try {
        console.log(req.user, payload);
        const updatedEmployee = await profileModel_1.EmployeeProfileModel.findOneAndUpdate({ account: req?.user }, {
            $addToSet: { widget: payload }
        }, { new: true });
        console.log(updatedEmployee);
        return updatedEmployee;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.addWidgetService = addWidgetService;
const applyForJob = async (req, payload) => {
    try {
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.applyForJob = applyForJob;
const loadDashboardFeedService = async (req) => {
    try {
        const profile = await profileModel_1.ProfileModel.findOne({ account: req.user });
        return profile;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.loadDashboardFeedService = loadDashboardFeedService;
