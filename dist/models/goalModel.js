"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoalModel = exports.goalSchema = void 0;
const mongoose_1 = require("mongoose");
exports.goalSchema = new mongoose_1.Schema({
    account: { type: mongoose_1.Schema.Types.ObjectId, ref: 'AccountModel' },
    name: { type: String, required: true, trim: true },
    targetAmount: { type: Number, required: true },
    currentAmount: { type: Number, default: 0 },
    daiyrate: { type: Number, default: 0 },
    timeframe: { type: Number, default: 1 },
    progress: { type: Number, default: 0 },
    isAchieved: { type: Boolean, default: false },
}, { timestamps: true });
exports.GoalModel = (0, mongoose_1.model)('GoalModel', exports.goalSchema);
