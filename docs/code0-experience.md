
# Code0 — AI-Assisted Development Experience

## Overview

During the development of DevTrack, I used the Code0 VS Code
extension to understand the repository architecture, analyze
cross-file dependencies, trace application workflows and
review authentication security.

I independently verified its explanations against the source
code and application test results.

## Activity 1 — Backend Architecture Analysis

### Objective
Understand the backend startup sequence, middleware execution
and dependencies between server.js, app.js and config/db.js.

### Code0 Assistance
- Explored the repository structure.
- Identified and examined the backend entry point.
- Explained environment variable initialization.
- Traced the MongoDB connection and Express startup sequence.
- Explained middleware execution order.

### Independent Verification
- Successfully connected the backend to MongoDB Atlas.
- Started the Express server on port 5001.
- Verified the /api/health endpoint.
- Confirmed that database connectivity is established before
  the HTTP server starts.

### Outcome
Improved understanding of backend architecture and separation
of responsibilities between application configuration,
database connectivity and server initialization.

### Evidence

![Architecture Prompt](code0/Backend-architecture-prompt.png)

![Architecture Analysis](code0/Backend architecture-response.png)

## Activity 2 — Authentication Workflow Analysis

### Objective
Trace registration and login requests across the
authentication module.

### Code0 Assistance
- Analyzed authentication routes and validators.
- Explained dependencies between controllers, services
  and database models.
- Traced registration and login request execution.
- Explained how protected routes retrieve the authenticated user.

### Independent Verification
- Verified successful user registration with HTTP 201.
- Verified successful login with HTTP 200.
- Confirmed unauthorized requests return HTTP 401.
- Verified duplicate registration returns HTTP 409.
- Validated password hashing through automated integration tests.

### Outcome
Developed a clearer understanding of authentication,
middleware execution and layered backend architecture.

### Evidence

![Authentication Prompt](code0/Authentication-prompt.png)

![Authentication Analysis](code0/Authentication-analysis.png)

## Activity 3 — Security and Maintainability Review

This task was covered as part of the authentication
analysis interaction.

### Objective
Review authentication security and identify potential
improvements.

### Code0 Assistance
- Explained bcrypt password hashing.
- Reviewed JWT generation and verification.
- Identified rate limiting as being limited to authentication routes.
- Identified the potential race condition during duplicate
  email registration.
- Suggested startup validation of the JWT secret.
- Reviewed centralized error handling.

### Independent Verification
- Confirmed that stored passwords are hashed.
- Verified JWT-protected API behavior.
- Confirmed duplicate email rejection.
- Verified unauthorized access prevention.
- Reviewed the unique email index and error middleware.

I also identified that password length validation is implemented
in the request validator rather than directly in the Mongoose
password schema, correcting a detail in the AI explanation.

### Outcome
Improved understanding of authentication security and identified
potential future enhancements. Suggested improvements were
reviewed but were not automatically applied.

### Evidence

![Security Review](code0/Security-review.webp)

## Developer Feedback

Code0 was useful for understanding cross-file relationships,
tracing request execution and reviewing existing implementations.

One limitation encountered was slow response generation during
larger repository analysis requests using the free model.

A subsequent automated testing review was attempted, but the
response did not complete within the available time.

## Independent Testing

DevTrack was independently validated using manual frontend
testing, REST API requests and automated Supertest integration
tests.

All 20 individual automated API test cases passed after
resolving a test database cleanup permission error.


## Activity 4 — Issue Ownership and Authorization Review

### Objective
Verify that users cannot access or modify issues belonging
to other users.

### Code0 Assistance
- Analyzed issueService.js.
- Explained ownership assignment using createdBy.
- Reviewed owner-specific database queries.
- Verified ownership checks during update and delete operations.
- Explained how authentication middleware supplies the user ID.

### Independent Verification
- Tested issue access using two different user accounts.
- Confirmed that cross-user read, update and delete requests
  return HTTP 404.
- Successfully passed the automated cross-user authorization test.

### Outcome
Verified user-level data isolation and improved understanding
of backend authorization.

### Evidence

![Issue Authorization Review](code0/issue-authorization-review.png)