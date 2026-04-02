import { Request, Response } from "express"
import { addWidgetService, loadDashboardFeedService } from "../services/employee.service"
import { errorMessage, successMessage } from "../helpers";

export const AddWidgetController = async (req: Request, res: Response) => {

    const updatedProfile = await addWidgetService(req, req.body.widget);
    if (updatedProfile) return successMessage(200, "Updated Profile", updatedProfile)(res);
    if (!updatedProfile) return errorMessage(400, "Failed to add widget", null)(res)

}


export const LoadDashboardFeedController = async (req: Request, res: Response) => {
    const dashboardFeed = await loadDashboardFeedService(req);
    if (dashboardFeed) return successMessage(200, "Dashboard Analytics", dashboardFeed)(res);
    if (!dashboardFeed) return errorMessage(400, "Could not load analytics", null)(res)
}
