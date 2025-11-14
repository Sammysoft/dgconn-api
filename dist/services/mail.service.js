"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyEmailService = void 0;
const resend_1 = require("resend");
const dotenv_1 = __importDefault(require("dotenv"));
const mail_1 = require("../utils/mail");
dotenv_1.default.config();
const resend = new resend_1.Resend(process.env.RESEND_API_KEY);
const verifyEmailService = async (senderMail, receiverMail, name, otpCode, cb) => {
    try {
        const { data, error } = await resend.emails.send({
            from: `Admin | DGConn <${senderMail}>`,
            to: receiverMail,
            subject: "Email Verification",
            html: (0, mail_1.verifyEmailTemplate)(name, otpCode),
            text: `Hello ${name}`,
        });
        if (error) {
            console.error('Resend error:', error);
            cb(error, null);
            return;
        }
        console.log('Email sent successfully via Resend:', data?.id);
        cb(null, data);
    }
    catch (err) {
        console.error('Unexpected error sending email:', err);
        cb(err, null);
    }
};
exports.verifyEmailService = verifyEmailService;
