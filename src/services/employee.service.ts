import { ProfileModel } from "../models/profileModel"



export const addWidgetService = async (req: any, payload: string) => {
    try {

        // console.log(req.user, payload)
        const updatedEmployee = await ProfileModel.findOneAndUpdate(
            { account: req?.user },
            {
                $addToSet:
                    { widget: payload }
            },
            { new: true });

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