"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.groupMaxedOutController = exports.checkGroupCapCeilingController = exports.getGroupsController = exports.joinGroupController = exports.alreadyJoinController = exports.joinGroupRequiredController = exports.createGroupController = exports.createGroupRequiredController = void 0;
const isRequired_1 = require("../utils/isRequired");
const helpers_1 = require("../helpers");
const group_service_1 = require("../services/group.service");
const groupModel_1 = require("../models/groupModel");
const createGroupRequiredController = (req, res, next) => {
    const data = {
        name: req.body.name,
        description: req.body.description,
        maxMembers: req.body.maxMembers,
        contributionFrequency: req.body.contributionFrequency,
        payoutFrequency: req.body.payoutFrequency,
        contributionAmount: req.body.contributionAmount
    };
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    return next();
};
exports.createGroupRequiredController = createGroupRequiredController;
const createGroupController = async (req, res) => {
    const data = {
        name: req.body.name,
        description: req.body.description,
        maxMembers: req.body.maxMembers,
        contributionFrequency: req.body.contributionFrequency,
        payoutFrequency: req.body.payoutFrequency,
        contributionAmount: req.body.contributionAmount
    };
    const response = await (0, group_service_1.createGroupService)(data, res);
    if (!response) {
        return (0, helpers_1.errorMessage)(400, "Could not create group", { response })(res);
    }
    if (response) {
        return (0, helpers_1.successMessage)(201, "Group created successfully", { groups: response.groups, newGroup: response.newGroup })(res);
    }
};
exports.createGroupController = createGroupController;
const joinGroupRequiredController = (req, res, next) => {
    const data = {
        groupId: req.params.groupId
    };
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    return next();
};
exports.joinGroupRequiredController = joinGroupRequiredController;
const alreadyJoinController = async (req, res, next) => {
    const existingGroup = await groupModel_1.GroupModel.findOne({
        _id: req.params.groupId,
        members: req.user,
    });
    if (existingGroup) {
        return (0, helpers_1.errorMessage)(400, "You already joined this group", null)(res);
    }
    return next();
};
exports.alreadyJoinController = alreadyJoinController;
const joinGroupController = async (req, res) => {
    const updatedGroup = await (0, group_service_1.joinGroupService)(req.user, req.params.groupId);
    if (updatedGroup)
        return (0, helpers_1.successMessage)(200, "Group successfully joined!", updatedGroup?._id)(res);
    if (!updatedGroup)
        return (0, helpers_1.errorMessage)(400, "Could not join group", {})(res);
};
exports.joinGroupController = joinGroupController;
const getGroupsController = async (req, res) => {
    const groups = await (0, group_service_1.getGroupsService)();
    const formattedGroup = await Promise.all(groups.map(async (group) => await (0, group_service_1.formatGroupsService)(group)));
    if (formattedGroup)
        return (0, helpers_1.successMessage)(200, "Groups", formattedGroup)(res);
    if (!formattedGroup)
        return (0, helpers_1.errorMessage)(400, 'Internal Server Error', null)(res);
};
exports.getGroupsController = getGroupsController;
const checkGroupCapCeilingController = async (req, res, next) => {
    const data = {
        maxMembers: req.body.maxMembers,
        contributionFrequency: req.body.contributionFrequency,
        payoutFrequency: req.body.payoutFrequency,
        contributionAmount: req.body.contributionAmount
    };
    await (0, group_service_1.checkGroupCapCeilingService)(data, res, next);
};
exports.checkGroupCapCeilingController = checkGroupCapCeilingController;
const groupMaxedOutController = async (req, res, next) => {
    await (0, group_service_1.groupMaxOutService)(req.params.groupId, res, next);
};
exports.groupMaxedOutController = groupMaxedOutController;
