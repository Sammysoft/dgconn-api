import { isRequired } from "../utils/isRequired";
import { emailValidatorHelper, errorMessage, successMessage } from "../helpers/index";
import { getUserByEmailService } from "../services/auth.service";
import { authRegisterAccountService } from "../services/user.service";
import bcrypt from "bcrypt";
import { Request, Response, NextFunction } from "express";
import { jwtService } from "../services/auth.service";
import { verifiedEmailService } from "../services/user.service";
import { verifyEmailService } from "../services/mail.service";

interface AuthRegisterData {
    email: string;
    fullname: string;
    phonenumber: string;
    password: string;
    role?: string;
}


// REGISTER CONTROLLERS

export const authRegisterRequiredController = (req: Request, res: Response, next: NextFunction) => {
    const data = {
        email: req.body.email,
        fullname: req.body.fullname,
        password: req.body.password,
        role: req.body.role
    }

    if (!emailValidatorHelper(data.email, res)) return;
    if (!isRequired(data, res)) return;

    return next();
}


export const authRegisterAccountController = async (req: Request, res: Response) => {
    const data = {
        email: req.body.email,
        fullname: req.body.fullname,
        password: req.body.password,
        role: req.body.role
    }

    const response = await authRegisterAccountService(data as AuthRegisterData, res as any);
    if (!response) {
        return errorMessage(400, "Could not create an account", { response })(res);
    }
    if (response) {
        return successMessage(201, "Account created successfully", { user: response })(res);
    }

}





// LOGIN CONTROLLERS

export const authLoginRequiredController = (req: Request, res: Response, next: NextFunction) => {
    const data = {
        email: req.body.email,
        password: req.body.password,
    }

    if (!emailValidatorHelper(data.email, res)) return;
    if (!isRequired(data, res)) return;

    return next();
}

export const authLoginAccountController = async (req: Request, res: Response) => {
    const data = {
        email: req.body.email,
        password: req.body.password
    }

    const user = await getUserByEmailService(data.email as string, res as Response);


    let decrypt = await bcrypt.compareSync(req.body.password, user.password);
    if (!decrypt) return errorMessage(401, "Invalid Credentials", req.body)(res);

    let id = user;
    if (user.isVerified === false) {
        await verifyEmailService(process.env.MAIL_USER as string, id?.email as string, id?.fullname as string, id?.otpCode as number, (err: any) => {
            if (err) console.log('Mail not sent: ', err);
            if (!err) console.log('Mail sent successfully');
        })


        return errorMessage(400,
            'Account not verified, verification code resent to your email',
            { data: 'Reverify' }
        )(res);


    }

    const token = jwtService({
        id: id?._id,
        email: id?.email,
        isAdmin: id?.isAdmin,
    });
    return successMessage(200, "Logged in", { token, fullname: user.fullname, email: user.email, role: user.role })(res);
}


// VERIFY EMAIL CONTROLLERS
export const authVerifyEmailRequiredController = (req: Request, res: Response, next: NextFunction) => {
    const data = {
        email: req.body.email,
        otpCode: req.body.otpCode,
    }

    if (!isRequired(data, res)) return;
    if (!emailValidatorHelper(data.email, res)) return;

    return next();
}


export const authVerifyEmailController = async (req: Request, res: Response) => {
    const data = {
        email: req.body.email,
        otpCode: req.body.otpCode,
    }

    const response = await verifiedEmailService({ body: data });
    if (!response) {
        return errorMessage(400, "Could not verify email", { response })(res);
    }
    if (response) {
        return successMessage(200, "Email verified successfully", { user: response })(res);
    }
}