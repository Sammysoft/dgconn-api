"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobModel = void 0;
const mongoose_1 = require("mongoose");
const jobSchema = new mongoose_1.Schema({
    account: { type: mongoose_1.Schema.Types.ObjectId, ref: "AccountModel" },
    title: { type: String, required: true },
    description: { type: String, required: true },
    requirements: { type: String, required: true },
    budget: { type: String, required: true },
    skills: { type: String, required: true },
    deadline: { type: Date, default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), required: true },
    tool: { type: String, required: true },
    status: { type: String, default: 'pending', enum: ["pending", "active", 'completed', "abandoned"] },
    applications: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'AccountModel' }]
}, { timestamps: true });
exports.JobModel = (0, mongoose_1.model)("Jobs", jobSchema);
