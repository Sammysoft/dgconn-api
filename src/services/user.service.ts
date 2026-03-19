import { errorMessage, successMessage } from "../helpers/index";
import { AccountModel, IAccount } from "../models/accountModel";
import { Response } from "express";
import { ProfileModel } from "../models/profileModel";
import bcrypt from 'bcrypt';
import { verifyEmailService } from "./mail.service";
import dotenv from 'dotenv';
import { JobModel } from "../models/jobModel";

dotenv.config();


/**
 * User Service to handle user registration and related operations.
 * @param {Object} data - The user data to be processed.
 * @param {Response} res - The Express response object.
 * @returns {Promise<void>} - Returns a promise that resolves when the operation is complete.
 */


interface AuthRegisterData {
  email: string;
  fullname: string;
  phonenumber: string;
  password: string;
  role?: string;
}


export const authRegisterAccountService = async (data: AuthRegisterData, res: Response) => {
  try {
    const userExists = await AccountModel.findOne({ email: data.email });
    if (userExists != null) {
      return errorMessage(400, "User already exists", { email: data.email })(res as any);
    } else {
      const hashedPassword = await bcrypt.hash(data.password, 10);
      const newUser = new AccountModel({
        fullname: data.fullname,
        email: data.email,
        password: hashedPassword,
        role: data.role || 'employee',
      });
      

      await newUser.save();


      await verifyEmailService(
        process.env.MAIL_USER as string,
        newUser.email as string,
        newUser.fullname as string,
        newUser.otpCode as number,
        (err: any) => {
          if (err) console.log('Mail not sent: ', err);
          if (!err) console.log('Mail sent successfully');
        });

      return newUser?._id;
    }
  } catch (error) {
    console.log('Could not register new user', error)
  }
}

interface VerifiedEmailRequest {
  body: {
    email: string;
    otpCode: string;
  };
}


export const verifiedEmailService = async (data: VerifiedEmailRequest) => {
  let account = await AccountModel.findOne({
    email: data.body.email as string,
    otpCode: data?.body?.otpCode as string,
  });

  try {
    if (account) {
      let isVerified = account.updateOtpIfExpired();
      if (!!isVerified) {
        let user = await AccountModel.findByIdAndUpdate(account._id, {
          $set: { isVerified: true },
        });
        return user;
      } else {
        return false;
      }
    } else {
      return false;
    }
  } catch (error) {
    console.log(error);
    return false;
  }
};

interface ResendVerificationEmailRequest {
  body: {
    email: string;
  };
}

export const resendVerificationEmailService = async (data: ResendVerificationEmailRequest, res: Response) => {
  try {
    let account = await AccountModel.findOne({ email: data.body.email as string });
    if (account) {
      return account;
    } else {
      return false;
    }
  } catch (error) {
    return false;
  }
};

export const resetPasswordService = async (
  userID: string,
  newPassword: string
): Promise<IAccount | false> => {
  try {

    let user = await AccountModel.findById(userID);
    if (!user) {
      return false;
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(newPassword, salt);

    user.password = hash;
    await user.save();

    return user;
  } catch (error) {
    console.error("Error in resetPasswordService:", error);
    return false;
  }
};



// PROFILE SERVICES
export const createProfileService = async (data:
  { account: string, avatarUrl: string, role: string },
  res: Response): Promise<any | Response> => {
  try {

    const newProfile = await ProfileModel.create(data);
    await newProfile.save();

    await AccountModel.findByIdAndUpdate(data.account, { profile: newProfile._id });

    return newProfile;
  } catch (error) {
    console.log('Could not create profile', error);
    return false;
  }
}

export const updateProfileService = async (userId: string, data: any): Promise<any | false> => {
  try {
    const updatedProfile = await ProfileModel.findOneAndUpdate({ account: userId }, data, { new: true });
    return updatedProfile;
  } catch (error) {
    console.log('Could not update profile', error);
    return false;
  }
}

export const getUserProfileService = async (userId: string): Promise<any | false> => {
  try {
    const profileDetails = await ProfileModel.findOne({ account: userId }).populate([
      {
        path: 'account',
        select: 'phonenumber fullname email',
      }
    ]);

    if (!profileDetails) {
      return { profile: null };
    }

    const postedJobs = await JobModel.find({ account: userId }).countDocuments();
    const completedJobs = await JobModel.find({ account: userId, status: "completed" }).countDocuments();
    const pendingJobs = await JobModel.find({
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
  } catch (error) {
    console.log('Could not fetch user details...', error);
    return false;
  }
};
