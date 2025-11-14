import { Response, Request, NextFunction } from "express";
import { isRequired } from "../utils/isRequired";
import { createProfileService, getUserProfileService } from "../services/user.service";
import { errorMessage, successMessage } from "../helpers";
import { updateProfileService } from "../services/user.service";


export const createProfileRequiredController = (req: any, res: Response, next: NextFunction) => {

    const data = {
        avatarUrl: req.body.avatarUrl,
        account: req.body.account
    }

    if (!isRequired(data, res)) return;
    return next();
}


export const createProfileController = async (req: any, res: Response) => {

    const data = {
        ...req.body,
        account: req.body.account
    }

    const response = await createProfileService(data, res as any);
    if (!response) {
        return errorMessage(400, "Could not create profile", { response })(res);
    }
    if (response) {
        return successMessage(201, "Profile created successfully", { profile: response })(res);
    }
}


export const updateProfileController = async (req: any, res: Response) => {

    const response = await updateProfileService(req.user, req.body);
    if (!response) {
        return errorMessage(400, "Could not update profile", { response })(res);
    }
    if (response) {
        return successMessage(200, "Profile updated successfully", { profile: response })(res);
    }
}


export const getProfileController = async (req: any, res: Response) => {
    const profile = await getUserProfileService(req.user);
    if (profile) {
        return successMessage(200, "User Profile", profile)(res);
    }
    if (!profile) {
        return errorMessage(400, 'Failed to fetch profile', null)(res);
    }
}