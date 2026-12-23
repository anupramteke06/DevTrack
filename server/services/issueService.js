const Issue = require("../models/Issue");

const allowedFields = [
    "title",
    "description",
    "category",
    "priority",
    "status"
];

const pickFields = (data) => {
    const result = {};

    for (const field of allowedFields) {
        if (data[field] !== undefined) {
            result[field] = data[field];
        }
    }

    return result;
};

const notFoundError = () => {
    const error = new Error("Issue not found");
    error.statusCode = 404;
    return error;
};

// Create issue
const createIssue = async (userId, data) => {
    return Issue.create({
        ...pickFields(data),
        createdBy: userId
    });
};

// Retrieve, search and filter issues
const getIssues = async (userId, filters) => {

    const query = { createdBy: userId };

    if (filters.search) {

        const escaped = filters.search.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        query.title = {
            $regex: escaped,
            $options: "i"
        };
    }

    if (filters.status) {
        query.status = filters.status;
    }

    if (filters.priority) {
        query.priority = filters.priority;
    }

    if (filters.category) {
        query.category = filters.category;
    }

    const page = Number(filters.page) || 1;
    const limit = Number(filters.limit) || 20;

    const sortOrder = filters.sort === "oldest" ? 1 : -1;

    const [issues, total] = await Promise.all([
        Issue.find(query)
            .sort({
                createdAt: sortOrder,
                _id: sortOrder
            })
            .skip((page - 1) * limit)
            .limit(limit),

        Issue.countDocuments(query)
    ]);

    return {
        issues,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        }
    };
};

// Get a single issue
const getIssueById = async (userId, issueId) => {

    const issue = await Issue.findOne({
        _id: issueId,
        createdBy: userId
    });

    if (!issue) {
        throw notFoundError();
    }

    return issue;
};

// Update issue
const updateIssue = async (userId, issueId, data) => {

    const issue = await Issue.findOneAndUpdate(
        {
            _id: issueId,
            createdBy: userId
        },
        {
            $set: pickFields(data)
        },
        {
           returnDocument: "after",
           runValidators: true
       } 
    );

    if (!issue) {
        throw notFoundError();
    }

    return issue;
};

// Delete issue
const deleteIssue = async (userId, issueId) => {

    const issue = await Issue.findOneAndDelete({
        _id: issueId,
        createdBy: userId
    });

    if (!issue) {
        throw notFoundError();
    }

    return issue;
};

module.exports = {
    createIssue,
    getIssues,
    getIssueById,
    updateIssue,
    deleteIssue
};