"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SellerProfileModel = exports.BuyerProfileModel = exports.EmployerProfileModel = exports.EmployeeProfileModel = exports.ProfileModel = void 0;
const mongoose_1 = require("mongoose");
const EmployeeProfileSchema = new mongoose_1.Schema({
    about: { type: String },
    twitter: { type: String },
    linkedin: { type: String },
    skills: { type: String },
    rate: { type: String },
    widget: [{ type: String, enum: ["gmail", "gpt", "zoom", "microsoft", "marketplace", "chat"] }],
    earnings: { type: Number, default: 0 },
    hires: { type: Number, default: 0 },
    reviews: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'ReviewModel' }]
});
const EmployerProfileSchema = new mongoose_1.Schema({
    companyname: { type: String },
    companylink: { type: String },
    companydescription: { type: String },
    companylocation: { type: String },
    phonenumber: { type: String },
    reviews: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'ReviewModel' }]
});
const BuyerProfileSchema = new mongoose_1.Schema({
    preferences: [{ type: String }],
    purchaseHistory: [{ type: String }],
});
const SellerProfileSchema = new mongoose_1.Schema({
    storeName: { type: String },
    storeUrl: { type: String },
    rating: { type: Number, default: 0 },
    productsListed: { type: Number, default: 0 },
    products: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'ProductModel' }]
});
const profileSchema = new mongoose_1.Schema({
    account: { type: mongoose_1.Schema.Types.ObjectId, ref: 'AccountModel', required: true },
    avatarUrl: { type: String, default: '' },
    role: {
        type: String,
        required: true,
        enum: ['employee', 'employer', 'buyer', 'seller'],
    },
}, {
    timestamps: true,
    discriminatorKey: 'role',
});
exports.ProfileModel = (0, mongoose_1.model)('Profile', profileSchema);
exports.EmployeeProfileModel = exports.ProfileModel.discriminator('employee', EmployeeProfileSchema);
exports.EmployerProfileModel = exports.ProfileModel.discriminator('employer', EmployerProfileSchema);
exports.BuyerProfileModel = exports.ProfileModel.discriminator('buyer', BuyerProfileSchema);
exports.SellerProfileModel = exports.ProfileModel.discriminator('seller', SellerProfileSchema);
