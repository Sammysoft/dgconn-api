"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authVerifyEmailController = exports.authVerifyEmailRequiredController = exports.authLoginAccountController = exports.authLoginRequiredController = exports.authRegisterAccountController = exports.authRegisterRequiredController = void 0;
const isRequired_1 = require("../utils/isRequired");
const index_1 = require("../helpers/index");
const auth_service_1 = require("../services/auth.service");
const user_service_1 = require("../services/user.service");
const bcrypt_1 = __importDefault(require("bcrypt"));
const auth_service_2 = require("../services/auth.service");
const user_service_2 = require("../services/user.service");
const mail_service_1 = require("../services/mail.service");
// REGISTER CONTROLLERS
const authRegisterRequiredController = (req, res, next) => {
    const data = {
        email: req.body.email,
        fullname: req.body.fullname,
        password: req.body.password,
        role: req.body.role
    };
    if (!(0, index_1.emailValidatorHelper)(data.email, res))
        return;
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    return next();
};
exports.authRegisterRequiredController = authRegisterRequiredController;
const authRegisterAccountController = async (req, res) => {
    const data = {
        email: req.body.email,
        fullname: req.body.fullname,
        password: req.body.password,
        role: req.body.role
    };
    const response = await (0, user_service_1.authRegisterAccountService)(data, res);
    if (!response) {
        return (0, index_1.errorMessage)(400, "Could not create an account", { response })(res);
    }
    if (response) {
        return (0, index_1.successMessage)(201, "Account created successfully", { user: response })(res);
    }
};
exports.authRegisterAccountController = authRegisterAccountController;
// LOGIN CONTROLLERS
const authLoginRequiredController = (req, res, next) => {
    const data = {
        email: req.body.email,
        password: req.body.password,
    };
    if (!(0, index_1.emailValidatorHelper)(data.email, res))
        return;
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    return next();
};
exports.authLoginRequiredController = authLoginRequiredController;
const authLoginAccountController = async (req, res) => {
    const data = {
        email: req.body.email,
        password: req.body.password
    };
    const user = await (0, auth_service_1.getUserByEmailService)(data.email, res);
    let decrypt = await bcrypt_1.default.compareSync(req.body.password, user.password);
    if (!decrypt)
        return (0, index_1.errorMessage)(401, "Invalid Credentials", req.body)(res);
    let id = user;
    if (user.isVerified === false) {
        await (0, mail_service_1.verifyEmailService)(process.env.MAIL_USER, id?.email, id?.fullname, id?.otpCode, (err) => {
            if (err)
                console.log('Mail not sent: ', err);
            if (!err)
                console.log('Mail sent successfully');
        });
        return (0, index_1.errorMessage)(400, 'Account not verified, verification code resent to your email', { data: 'Reverify' })(res);
    }
    const token = (0, auth_service_2.jwtService)({
        id: id?._id,
        email: id?.email,
        isAdmin: id?.isAdmin,
    });
    return (0, index_1.successMessage)(200, "Logged in", { token, fullname: user.fullname, email: user.email, role: user.role })(res);
};
exports.authLoginAccountController = authLoginAccountController;
// VERIFY EMAIL CONTROLLERS
const authVerifyEmailRequiredController = (req, res, next) => {
    const data = {
        email: req.body.email,
        otpCode: req.body.otpCode,
    };
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    if (!(0, index_1.emailValidatorHelper)(data.email, res))
        return;
    return next();
};
exports.authVerifyEmailRequiredController = authVerifyEmailRequiredController;
const authVerifyEmailController = async (req, res) => {
    const data = {
        email: req.body.email,
        otpCode: req.body.otpCode,
    };
    const response = await (0, user_service_2.verifiedEmailService)({ body: data });
    if (!response) {
        return (0, index_1.errorMessage)(400, "Could not verify email", { response })(res);
    }
    if (response) {
        return (0, index_1.successMessage)(200, "Email verified successfully", { user: response })(res);
    }
};
exports.authVerifyEmailController = authVerifyEmailController;
