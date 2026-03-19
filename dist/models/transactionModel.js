"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionModel = void 0;
const mongoose_1 = require("mongoose");
const transactionSchema = new mongoose_1.Schema({
    account: { type: mongoose_1.Schema.Types.ObjectId, ref: "AccountModel" },
    amount: { type: Number, default: 0 },
    status: { type: String, enum: ["pending", 'declined', 'delivered'] },
    transactionId: { type: String },
    paymentMethod: { type: String }
}, { timestamps: true });
exports.TransactionModel = (0, mongoose_1.model)('Transactions', transactionSchema);
