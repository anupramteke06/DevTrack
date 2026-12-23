require("dotenv").config();

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { randomBytes } = require("node:crypto");
const request = require("supertest");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

process.env.NODE_ENV = "test";
process.env.JWT_SECRET = randomBytes(32).toString("hex");

const app = require("../app");
const User = require("../models/User");
const Issue = require("../models/Issue");

const testDbName = `devtrack_test_${randomBytes(8).toString("hex")}`;

let token;
let secondToken;
let issueId;

const testUser = {
    name: "Test Developer",
    email: "developer@example.com",
    password: "TestPassword123!"
};

// Connect to isolated test database
before(async () => {

    await mongoose.connect(process.env.MONGO_URI, {
        dbName: testDbName
    });

    assert.equal(mongoose.connection.name, testDbName);

    await Promise.all([
        User.init(),
        Issue.init()
    ]);
});

// Clean up only the temporary test database
after(async () => {

    try {

        if (
            mongoose.connection.readyState === 1 &&
            mongoose.connection.name === testDbName
        ) {
            await Issue.deleteMany({});
            await User.deleteMany({});
        }

    } finally {
        await mongoose.disconnect();
    }
});

test("DevTrack API integration tests", async (t) => {

    await t.test("Health check", async () => {

        const res = await request(app)
            .get("/api/health");

        assert.equal(res.status, 200);
        assert.equal(res.body.success, true);
    });

    await t.test("Register user", async () => {

        const res = await request(app)
            .post("/api/auth/register")
            .send(testUser);

        assert.equal(res.status, 201);
        assert.equal(res.body.user.email, testUser.email);
        assert.ok(res.body.token);
        assert.equal(res.body.user.password, undefined);

        token = res.body.token;
    });

    await t.test("Password is hashed in database", async () => {

        const user = await User.findOne({
            email: testUser.email
        }).select("+password");

        assert.ok(user);
        assert.notEqual(user.password, testUser.password);

        assert.equal(
            await bcrypt.compare(testUser.password, user.password),
            true
        );
    });

    await t.test("Reject duplicate registration", async () => {

        const res = await request(app)
            .post("/api/auth/register")
            .send(testUser);

        assert.equal(res.status, 409);
    });

    await t.test("Login with valid credentials", async () => {

        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: testUser.password
            });

        assert.equal(res.status, 200);
        assert.ok(res.body.token);

        token = res.body.token;
    });

    await t.test("Reject incorrect password", async () => {

        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: "WrongPassword"
            });

        assert.equal(res.status, 401);
    });

    await t.test("Reject unauthorized request", async () => {

        const res = await request(app)
            .get("/api/issues");

        assert.equal(res.status, 401);
    });

    await t.test("Retrieve authenticated user", async () => {

        const res = await request(app)
            .get("/api/auth/me")
            .set("Authorization", `Bearer ${token}`);

        assert.equal(res.status, 200);
        assert.equal(res.body.user.email, testUser.email);
    });

    await t.test("Reject invalid issue data", async () => {

        const res = await request(app)
            .post("/api/issues")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "A",
                priority: "Invalid"
            });

        assert.equal(res.status, 400);
    });

    await t.test("Create issue", async () => {

        const res = await request(app)
            .post("/api/issues")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Login API error",
                description: "Login API returns an unexpected error.",
                category: "Bug",
                priority: "High",
                status: "Open"
            });

        assert.equal(res.status, 201);
        assert.equal(res.body.issue.title, "Login API error");

        issueId = res.body.issue._id;

        const storedIssue = await Issue.findById(issueId);

        assert.ok(storedIssue);
        assert.equal(storedIssue.priority, "High");
    });

    await t.test("Retrieve issue list", async () => {

        const res = await request(app)
            .get("/api/issues")
            .set("Authorization", `Bearer ${token}`);

        assert.equal(res.status, 200);
        assert.equal(res.body.issues.length, 1);
        assert.equal(res.body.pagination.total, 1);
    });

    await t.test("Retrieve specific issue", async () => {

        const res = await request(app)
            .get(`/api/issues/${issueId}`)
            .set("Authorization", `Bearer ${token}`);

        assert.equal(res.status, 200);
        assert.equal(res.body.issue._id, issueId);
    });

    await t.test("Update issue status", async () => {

        const res = await request(app)
            .patch(`/api/issues/${issueId}`)
            .set("Authorization", `Bearer ${token}`)
            .send({
                status: "In Progress"
            });

        assert.equal(res.status, 200);
        assert.equal(res.body.issue.status, "In Progress");
    });

    await t.test("Search issues", async () => {

        const res = await request(app)
            .get("/api/issues")
            .query({ search: "Login" })
            .set("Authorization", `Bearer ${token}`);

        assert.equal(res.status, 200);
        assert.equal(res.body.issues.length, 1);
    });

    await t.test("Filter issues", async () => {

        const res = await request(app)
            .get("/api/issues")
            .query({
                priority: "High",
                status: "In Progress"
            })
            .set("Authorization", `Bearer ${token}`);

        assert.equal(res.status, 200);
        assert.equal(res.body.issues.length, 1);
    });

    await t.test("Verify dashboard statistics", async () => {

        const res = await request(app)
            .get("/api/dashboard/stats")
            .set("Authorization", `Bearer ${token}`);

        assert.equal(res.status, 200);
        assert.equal(res.body.stats.total, 1);
        assert.equal(res.body.stats.inProgress, 1);
        assert.equal(res.body.stats.byPriority.High, 1);
    });

    await t.test("Register second user", async () => {

        const res = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Second Developer",
                email: "second@example.com",
                password: "SecondPassword123!"
            });

        assert.equal(res.status, 201);
        secondToken = res.body.token;
    });

    await t.test("Prevent cross-user issue access", async () => {

        const list = await request(app)
            .get("/api/issues")
            .set("Authorization", `Bearer ${secondToken}`);

        assert.equal(list.status, 200);
        assert.equal(list.body.issues.length, 0);

        const read = await request(app)
            .get(`/api/issues/${issueId}`)
            .set("Authorization", `Bearer ${secondToken}`);

        assert.equal(read.status, 404);

        const update = await request(app)
            .patch(`/api/issues/${issueId}`)
            .set("Authorization", `Bearer ${secondToken}`)
            .send({ status: "Resolved" });

        assert.equal(update.status, 404);

        const remove = await request(app)
            .delete(`/api/issues/${issueId}`)
            .set("Authorization", `Bearer ${secondToken}`);

        assert.equal(remove.status, 404);
    });

    await t.test("Reject invalid MongoDB ID", async () => {

        const res = await request(app)
            .get("/api/issues/invalid-id")
            .set("Authorization", `Bearer ${token}`);

        assert.equal(res.status, 400);
    });

    await t.test("Delete issue", async () => {

        const res = await request(app)
            .delete(`/api/issues/${issueId}`)
            .set("Authorization", `Bearer ${token}`);

        assert.equal(res.status, 200);

        const issue = await Issue.findById(issueId);
        assert.equal(issue, null);
    });

});