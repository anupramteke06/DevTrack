const Issue = require("../models/Issue");

const getStats = async (userId) => {

    const results = await Issue.aggregate([
        {
            $match: {
                createdBy: userId
            }
        },
        {
            $group: {
                _id: {
                    status: "$status",
                    priority: "$priority"
                },
                count: {
                    $sum: 1
                }
            }
        }
    ]);

    const stats = {
        total: 0,
        open: 0,
        inProgress: 0,
        resolved: 0,
        byPriority: {
            Low: 0,
            Medium: 0,
            High: 0,
            Critical: 0
        }
    };

    for (const result of results) {

        const { status, priority } = result._id;
        const count = result.count;

        stats.total += count;

        if (status === "Open") {
            stats.open += count;
        }

        if (status === "In Progress") {
            stats.inProgress += count;
        }

        if (status === "Resolved") {
            stats.resolved += count;
        }

        if (Object.hasOwn(stats.byPriority, priority)) {
            stats.byPriority[priority] += count;
        }
    }

    return stats;
};

module.exports = { getStats };