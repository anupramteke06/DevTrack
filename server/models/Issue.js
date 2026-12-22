const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 150
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 2000
        },

        category: {
            type: String,
            enum: [
                "Bug",
                "Feature Request",
                "Improvement"
            ],
            default: "Bug"
        },

        priority: {
            type: String,
            enum: [
                "Low",
                "Medium",
                "High",
                "Critical"
            ],
            default: "Medium"
        },

        status: {
            type: String,
            enum: [
                "Open",
                "In Progress",
                "Resolved"
            ],
            default: "Open"
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

issueSchema.index({
    createdBy: 1,
    createdAt: -1
});

module.exports = mongoose.model("Issue", issueSchema);