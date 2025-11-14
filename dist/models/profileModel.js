"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileModel = void 0;
const mongoose_1 = require("mongoose");
const profileSchema = new mongoose_1.Schema({
    account: { type: mongoose_1.Schema.Types.ObjectId, ref: 'AccountModel', required: true },
    avatarUrl: { type: String, default: '' },
}, { timestamps: true });
exports.ProfileModel = (0, mongoose_1.model)('Profile', profileSchema);
