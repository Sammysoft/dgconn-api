"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationModel = void 0;
const mongoose_1 = require("mongoose");
const applicationSchema = new mongoose_1.Schema({
    jobs: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Jobs' },
    paymentMethod: { type: String, default: "milestone", enum: ["milestone", "project"] },
    coverLetter: { type: String },
    amount: { type: Number },
    account: { type: mongoose_1.Schema.Types.ObjectId, ref: "AccountModel" },
    status: { type: String, default: "Pending" }
}, {
    timestamps: true
});
exports.ApplicationModel = (0, mongoose_1.model)('ApplicationModel', applicationSchema);
