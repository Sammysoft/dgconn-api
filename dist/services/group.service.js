"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkGroupCapCeilingService = exports.getGroupsService = exports.formatGoalsService = exports.formatGroupsService = exports.groupMaxOutService = exports.joinGroupService = exports.createGroupService = exports.sanitizedGroups = exports.fetchAllGroupsService = void 0;
const groupModel_1 = require("../models/groupModel");
const profileModel_1 = require("../models/profileModel");
const helpers_1 = require("../helpers");
const fetchAllGroupsService = async (res) => {
    try {
        const groups = await groupModel_1.GroupModel.find()
            .populate('members', 'email fullname');
        return (0, exports.sanitizedGroups)(groups);
    }
    catch (error) {
        console.log('Could not fetch groups', error);
        return false;
    }
};
exports.fetchAllGroupsService = fetchAllGroupsService;
const sanitizedGroups = (groups) => {
    return groups.map(group => ({
        id: group._id,
        name: group.name,
        description: group.description,
        maxMembers: group.maxMembers,
        progress: group.progress,
        contributionFrequency: group.contributionFrequency,
        payoutFrequency: group.payoutFrequency,
        createdAt: group.createdAt,
        updatedAt: group.updatedAt,
        members: group.members || [],
    }));
};
exports.sanitizedGroups = sanitizedGroups;
const createGroupService = async (data, res) => {
    try {
        const newGroup = await groupModel_1.GroupModel.create(data);
        await newGroup.save();
        const groups = await (0, exports.fetchAllGroupsService)(res);
        return { groups, newGroup };
    }
    catch (error) {
        console.log('Could not create group', error);
        return false;
    }
};
exports.createGroupService = createGroupService;
const joinGroupService = async (memberId, groupId) => {
    const memberObjectId = memberId;
    const groupObjectId = groupId;
    try {
        const updatedGroup = await groupModel_1.GroupModel.findByIdAndUpdate(groupId, {
            $addToSet: { members: memberObjectId }
        }, { new: true }).lean();
        await profileModel_1.ProfileModel.findOneAndUpdate({ account: memberId }, {
            $addToSet: { contributionGroups: groupObjectId }
        }, { new: true }).lean();
        return updatedGroup;
    }
    catch (error) {
        console.log('Could not join the group', error);
        return false;
    }
};
exports.joinGroupService = joinGroupService;
const groupMaxOutService = async (groupId, res, next) => {
    try {
        let maxedOut;
        let group = await groupModel_1.GroupModel.findById(groupId);
        maxedOut = !!(Number(group?.members.length) >= Number(group?.maxMembers));
        if (maxedOut) {
            return (0, helpers_1.errorMessage)(400, "Group maximum target has been reached!, please apply to join another group");
        }
        if (!maxedOut)
            return next();
    }
    catch (error) {
        console.log('Failed to maxout service..', error);
        return false;
    }
};
exports.groupMaxOutService = groupMaxOutService;
const formatGroupsService = async (data) => {
    const { _v, _id, name, description, members, maxMembers, status, progress, createdAt, updatedAt, contributionFrequency, contributionAmount, payoutFrequency, ...rest } = data;
    return {
        title: name,
        id: _id,
        description: description,
        contributionFrequency: contributionFrequency,
        payoutFrequency: payoutFrequency,
        contributionAmount: contributionAmount,
        members: Array.isArray(members) ?
            members.map((member) => ({
                avatar: member && member?.profile?.avatarUrl || "",
                fullname: member?.fullname || "",
            })) : [],
        progress: progress,
        count: members.length || 0,
        status: status
    };
};
exports.formatGroupsService = formatGroupsService;
const formatGoalsService = async (data) => {
    const { _v, _id, name, dailyrate, currentAmount, targetAmount, progress, isAchieved, ...rest } = data;
    return {
        name, dailyrate, currentAmount, targetAmount, id: _id, isAchieved, progress
    };
};
exports.formatGoalsService = formatGoalsService;
const getGroupsService = async () => {
    try {
        const groups = await groupModel_1.GroupModel.find({}).populate([{
                path: 'members', select: 'fullname profile',
                populate: { path: "profile", select: 'avatarUrl' }
            }]);
        return groups;
    }
    catch (error) {
        console.log(error);
    }
};
exports.getGroupsService = getGroupsService;
const checkGroupCapCeilingService = async (data, res, next) => {
    try {
        const { contributionFrequency, maxMembers, payoutFrequency, contributionAmount } = data;
        let ceil = 100000;
        let freqConvert;
        let payConvert;
        switch (contributionFrequency) {
            case 'daily':
                freqConvert = 1;
                break;
            case 'weekly':
                freqConvert = 7;
                break;
            case 'monthly':
                freqConvert = 31;
                break;
            default:
                freqConvert = 1;
                break;
        }
        switch (payoutFrequency) {
            case 'weekly':
                payConvert = 7;
                break;
            case 'monthly':
                payConvert = 31;
                break;
            case 'yearly':
                payConvert = 365;
                break;
            default:
                payConvert = 7;
                break;
        }
        let payoutAmount = Number(maxMembers) * Number(contributionAmount) * (Math.ceil(Number(freqConvert) / Number(payConvert)));
        console.log(payoutAmount, maxMembers, contributionAmount, freqConvert, payConvert);
        let ceilStatus = !!(Number(payoutAmount) < Number(ceil));
        if (ceilStatus)
            return next();
        if (!ceilStatus) {
            return (0, helpers_1.errorMessage)(400, 'Group can not be created as the maximum ceiling for payouts has been exceeded!, a maximum of NGN100,000 per payouts', null)(res);
        }
    }
    catch (error) {
        console.log('Error in checking cap ceiling...', error);
        return false;
    }
};
exports.checkGroupCapCeilingService = checkGroupCapCeilingService;
