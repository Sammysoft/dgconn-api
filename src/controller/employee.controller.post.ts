import { Request, Response } from "express"
import { addWidgetService } from "../services/employee.service"
import { errorMessage, successMessage } from "../helpers";

export const AddWidgetController = async (req: Request, res: Response) => {

    const updatedProfile = await addWidgetService(req, req.body.widget);
    if (updatedProfile) return successMessage(200, "Updated Profile", updatedProfile)(res);
    if (!updatedProfile) return errorMessage(400, "Failed to add widget", null)(res)

}

