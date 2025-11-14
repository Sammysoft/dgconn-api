"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfileController = exports.updateProfileController = exports.createProfileController = exports.createProfileRequiredController = void 0;
const isRequired_1 = require("../utils/isRequired");
const user_service_1 = require("../services/user.service");
const helpers_1 = require("../helpers");
const user_service_2 = require("../services/user.service");
const createProfileRequiredController = (req, res, next) => {
    const data = {
        avatarUrl: req.body.avatarUrl,
        phonenumber: req.body.phonenumber,
        account: req.user
    };
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    return next();
};
exports.createProfileRequiredController = createProfileRequiredController;
const createProfileController = async (req, res) => {
    const data = {
        avatarUrl: req.body.avatarUrl,
        phonenumber: req.body.phonenumber,
        account: req.user
    };
    const response = await (0, user_service_1.createProfileService)(data, res);
    if (!response) {
        return (0, helpers_1.errorMessage)(400, "Could not create profile", { response })(res);
    }
    if (response) {
        return (0, helpers_1.successMessage)(201, "Profile created successfully", { profile: response })(res);
    }
};
exports.createProfileController = createProfileController;
const updateProfileController = async (req, res) => {
    const response = await (0, user_service_2.updateProfileService)(req.user, req.body);
    if (!response) {
        return (0, helpers_1.errorMessage)(400, "Could not update profile", { response })(res);
    }
    if (response) {
        return (0, helpers_1.successMessage)(200, "Profile updated successfully", { profile: response })(res);
    }
};
exports.updateProfileController = updateProfileController;
const getProfileController = async (req, res) => {
    const profile = await (0, user_service_1.getUserProfileService)(req.user);
    if (profile) {
        return (0, helpers_1.successMessage)(200, "User Profile", profile)(res);
    }
    if (!profile) {
        return (0, helpers_1.errorMessage)(400, 'Failed to fetch profile', null)(res);
    }
};
exports.getProfileController = getProfileController;
