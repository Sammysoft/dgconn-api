"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateGoalController = exports.CreateGoalRequiredController = void 0;
const isRequired_1 = require("../utils/isRequired");
const goal_service_1 = require("../services/goal.service");
const helpers_1 = require("../helpers");
const CreateGoalRequiredController = async (req, res, next) => {
    const data = {
        name: req.body.name,
        targetAmount: req.body.targetAmount,
        timeframe: req.body.timeframe,
        dailyrate: req.body.dailyrate,
    };
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    return next();
};
exports.CreateGoalRequiredController = CreateGoalRequiredController;
const CreateGoalController = async (req, res) => {
    const data = {
        name: req.body.name,
        targetAmount: req.body.targetAmount,
        timeframe: req.body.timeframe,
        dailyrate: req.body.dailyrate,
        account: req.user
    };
    const newGoal = await (0, goal_service_1.CreateGoalService)(data, req.user);
    if (newGoal)
        return (0, helpers_1.successMessage)(200, 'Goal has been set!', newGoal)(res);
    if (!newGoal)
        return (0, helpers_1.errorMessage)(400, 'Could not set Goal', null)(res);
};
exports.CreateGoalController = CreateGoalController;
