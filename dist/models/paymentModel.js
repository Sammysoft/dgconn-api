"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentModel = void 0;
const mongoose_1 = require("mongoose");
const paymentSchema = new mongoose_1.Schema({
    account: { type: mongoose_1.Schema.Types.ObjectId, ref: "AccountModel" },
    country: { type: String, },
    accountType: {
        type: String, default: 'personal', enum: ["personal", "business"]
    },
    paymentMethod: { type: String, required: true },
    bankCountry: { code: String, name: String },
    bankAccountNumber: { type: Number, required: true },
    bankName: { type: String, required: true },
    swiftCode: { type: String }
}, { timestamps: true });
exports.PaymentModel = (0, mongoose_1.model)('Payments', paymentSchema);
