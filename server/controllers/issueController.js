const issueService = require("../services/issueService");
const asyncHandler = require("../utils/asyncHandler");

// Create issue
const createIssue = asyncHandler(async (req, res) => {

    const issue = await issueService.createIssue(
        req.user._id,
        req.body
    );

    res.status(201).json({
        success: true,
        message: "Issue created successfully",
        issue
    });
});

// Get all issues
const getIssues = asyncHandler(async (req, res) => {

    const result = await issueService.getIssues(
        req.user._id,
        req.query
    );

    res.status(200).json({
        success: true,
        ...result
    });
});

// Get single issue
const getIssueById = asyncHandler(async (req, res) => {

    const issue = await issueService.getIssueById(
        req.user._id,
        req.params.id
    );

    res.status(200).json({
        success: true,
        issue
    });
});

// Update issue
const updateIssue = asyncHandler(async (req, res) => {

    const issue = await issueService.updateIssue(
        req.user._id,
        req.params.id,
        req.body
    );

    res.status(200).json({
        success: true,
        message: "Issue updated successfully",
        issue
    });
});

// Delete issue
const deleteIssue = asyncHandler(async (req, res) => {

    await issueService.deleteIssue(
        req.user._id,
        req.params.id
    );

    res.status(200).json({
        success: true,
        message: "Issue deleted successfully"
    });
});

module.exports = {
    createIssue,
    getIssues,
    getIssueById,
    updateIssue,
    deleteIssue
};