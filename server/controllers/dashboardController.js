const dashboardService = require("../services/dashboardService");
const asyncHandler = require("../utils/asyncHandler");

const getStats = asyncHandler(async (req, res) => {

    const stats = await dashboardService.getStats(
        req.user._id
    );

    res.status(200).json({
        success: true,
        stats
    });
});

module.exports = { getStats };