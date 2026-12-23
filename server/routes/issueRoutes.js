const express = require("express");

const {
    createIssue,
    getIssues,
    getIssueById,
    updateIssue,
    deleteIssue
} = require("../controllers/issueController");

const {
    createIssueValidator,
    updateIssueValidator,
    issueIdValidator,
    listIssueValidator
} = require("../validators/issueValidator");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Protect all issue routes
router.use(protect);

router.post("/", createIssueValidator, createIssue);

router.get("/", listIssueValidator, getIssues);

router.get("/:id", issueIdValidator, getIssueById);

router.patch("/:id", updateIssueValidator, updateIssue);

router.delete("/:id", issueIdValidator, deleteIssue);

module.exports = router;