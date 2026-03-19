"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserProfileService = exports.updateProfileService = exports.createProfileService = exports.resetPasswordService = exports.resendVerificationEmailService = exports.verifiedEmailService = exports.authRegisterAccountService = void 0;
const index_1 = require("../helpers/index");
const accountModel_1 = require("../models/accountModel");
const profileModel_1 = require("../models/profileModel");
const bcrypt_1 = __importDefault(require("bcrypt"));
const mail_service_1 = require("./mail.service");
const dotenv_1 = __importDefault(require("dotenv"));
const jobModel_1 = require("../models/jobModel");
dotenv_1.default.config();
const authRegisterAccountService = async (data, res) => {
    try {
        const userExists = await accountModel_1.AccountModel.findOne({ email: data.email });
        if (userExists != null) {
            return (0, index_1.errorMessage)(400, "User already exists", { email: data.email })(res);
        }
        else {
            const hashedPassword = await bcrypt_1.default.hash(data.password, 10);
            const newUser = new accountModel_1.AccountModel({
                fullname: data.fullname,
                email: data.email,
                password: hashedPassword,
                role: data.role || 'employee',
            });
            await newUser.save();
            await (0, mail_service_1.verifyEmailService)(process.env.MAIL_USER, newUser.email, newUser.fullname, newUser.otpCode, (err) => {
                if (err)
                    console.log('Mail not sent: ', err);
                if (!err)
                    console.log('Mail sent successfully');
            });
            return newUser?._id;
        }
    }
    catch (error) {
        console.log('Could not register new user', error);
    }
};
exports.authRegisterAccountService = authRegisterAccountService;
const verifiedEmailService = async (data) => {
    let account = await accountModel_1.AccountModel.findOne({
        email: data.body.email,
        otpCode: data?.body?.otpCode,
    });
    try {
        if (account) {
            let isVerified = account.updateOtpIfExpired();
            if (!!isVerified) {
                let user = await accountModel_1.AccountModel.findByIdAndUpdate(account._id, {
                    $set: { isVerified: true },
                });
                return user;
            }
            else {
                return false;
            }
        }
        else {
            return false;
        }
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.verifiedEmailService = verifiedEmailService;
const resendVerificationEmailService = async (data, res) => {
    try {
        let account = await accountModel_1.AccountModel.findOne({ email: data.body.email });
        if (account) {
            return account;
        }
        else {
            return false;
        }
    }
    catch (error) {
        return false;
    }
};
exports.resendVerificationEmailService = resendVerificationEmailService;
const resetPasswordService = async (userID, newPassword) => {
    try {
        let user = await accountModel_1.AccountModel.findById(userID);
        if (!user) {
            return false;
        }
        const salt = await bcrypt_1.default.genSalt(10);
        const hash = await bcrypt_1.default.hash(newPassword, salt);
        user.password = hash;
        await user.save();
        return user;
    }
    catch (error) {
        console.error("Error in resetPasswordService:", error);
        return false;
    }
};
exports.resetPasswordService = resetPasswordService;
// PROFILE SERVICES
const createProfileService = async (data, res) => {
    try {
        const newProfile = await profileModel_1.ProfileModel.create(data);
        await newProfile.save();
        await accountModel_1.AccountModel.findByIdAndUpdate(data.account, { profile: newProfile._id });
        return newProfile;
    }
    catch (error) {
        console.log('Could not create profile', error);
        return false;
    }
};
exports.createProfileService = createProfileService;
const updateProfileService = async (userId, data) => {
    try {
        const updatedProfile = await profileModel_1.ProfileModel.findOneAndUpdate({ account: userId }, data, { new: true });
        return updatedProfile;
    }
    catch (error) {
        console.log('Could not update profile', error);
        return false;
    }
};
exports.updateProfileService = updateProfileService;
const getUserProfileService = async (userId) => {
    try {
        const profileDetails = await profileModel_1.ProfileModel.findOne({ account: userId }).populate([
            {
                path: 'account',
                select: 'phonenumber fullname email',
            }
        ]);
        if (!profileDetails) {
            return { profile: null };
        }
        const postedJobs = await jobModel_1.JobModel.find({ account: userId }).countDocuments();
        const completedJobs = await jobModel_1.JobModel.find({ account: userId, status: "completed" }).countDocuments();
        const pendingJobs = await jobModel_1.JobModel.find({
            account: userId, status: 'pending'
        }).countDocuments();
        return {
            profile: {
                ...profileDetails,
                account: profileDetails.account,
                postedJobs,
                completedJobs,
                pendingJobs
            },
        };
    }
    catch (error) {
        console.log('Could not fetch user details...', error);
        return false;
    }
};
exports.getUserProfileService = getUserProfileService;
