import { EmployeeProfileModel, ProfileModel } from "../models/profileModel"
import { ReviewModel } from "../models/reviewModel";


export const addWidgetService = async (req: any, payload: string) => {
    try {

        console.log(req.user, payload)
        const updatedEmployee = await EmployeeProfileModel.findOneAndUpdate(
            { account: req?.user },
            {
                $addToSet:
                    { widget: payload }
            },
            { new: true });

            console.log(updatedEmployee)

        return updatedEmployee;
    } catch (error) {
        console.log(error)
        return false
    }
}

export const applyForJob = async (req: any, payload: any) => {
    try {

    } catch (error) {
        console.log(error)
        return false
    }
}

export const loadDashboardFeedService = async (req: any) => {
    try {
        const profile = await ProfileModel.findOne({ account: req.user })

        return profile

    } catch (error) {
        console.log(error);
        return false;
    }
}