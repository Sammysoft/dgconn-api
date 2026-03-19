"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddWidgetController = void 0;
const employee_service_1 = require("../services/employee.service");
const helpers_1 = require("../helpers");
const AddWidgetController = async (req, res) => {
    const updatedProfile = await (0, employee_service_1.addWidgetService)(req, req.body.widget);
    if (updatedProfile)
        return (0, helpers_1.successMessage)(200, "Updated Profile", updatedProfile)(res);
    if (!updatedProfile)
        return (0, helpers_1.errorMessage)(400, "Failed to add widget", null)(res);
};
exports.AddWidgetController = AddWidgetController;
