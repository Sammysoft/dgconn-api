"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyForJob = exports.addWidgetService = void 0;
const profileModel_1 = require("../models/profileModel");
const addWidgetService = async (req, payload) => {
    try {
        // console.log(req.user, payload)
        const updatedEmployee = await profileModel_1.ProfileModel.findOneAndUpdate({ account: req?.user }, {
            $addToSet: { widget: payload }
        }, { new: true });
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
