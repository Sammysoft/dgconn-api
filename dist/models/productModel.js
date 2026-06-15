"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductModel = void 0;
const mongoose_1 = require("mongoose");
const productSchema = new mongoose_1.Schema({
    account: { type: mongoose_1.Schema.Types.ObjectId, ref: "AccountModel" },
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    price: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    images: [{ type: String }],
    size: { type: String },
    color: { type: String },
    status: { type: String, default: "sales", enum: ['sales', 'out_of_stock'] }
}, {
    timestamps: true
});
exports.ProductModel = (0, mongoose_1.model)("ProductModel", productSchema);
