"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupModel = void 0;
const mongoose_1 = require("mongoose");
const groupSchema = new mongoose_1.Schema({
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: '' },
    members: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'AccountModel' }],
    maxMembers: { type: Number, default: 100 },
    progress: { type: Number, default: 0 },
    contributionAmount: { type: Number, required: true },
    status: {
        type: String, default: "pending",
        enum: ["pending", 'approved', 'completed']
    },
    contributionFrequency: {
        type: String,
        enum: ['daily', 'weekly', 'monthly'],
        default: 'monthly'
    },
    payoutFrequency: {
        type: String,
        enum: ['monthly', 'quarterly', 'bi-yearly', 'yearly'],
        default: 'monthly'
    },
}, { timestamps: true });
exports.GroupModel = (0, mongoose_1.model)('Group', groupSchema);
