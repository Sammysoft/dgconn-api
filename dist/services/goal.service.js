"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateGoalService = void 0;
const goalModel_1 = require("../models/goalModel");
const profileModel_1 = require("../models/profileModel");
const CreateGoalService = async (data, userId) => {
    try {
        const newGoal = await goalModel_1.GoalModel.create(data);
        await newGoal.save();
        await profileModel_1.ProfileModel.findOneAndUpdate({ account: userId }, {
            $addToSet: { contributionGoals: newGoal._id }
        }, { new: true });
        return newGoal;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.CreateGoalService = CreateGoalService;
