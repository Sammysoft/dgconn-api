"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewModel = void 0;
const mongoose_1 = require("mongoose");
const reviewSchema = new mongoose_1.Schema({
    stars: { type: Number, default: 1 },
    comment: { type: String, required: true },
    account: { type: mongoose_1.Schema.Types.ObjectId, ref: "AccountModel" },
    commentId: { type: mongoose_1.Schema.Types.ObjectId, ref: "AccountModel" }
}, {
    timestamps: true
});
exports.ReviewModel = (0, mongoose_1.model)("ReviewModel", reviewSchema);
