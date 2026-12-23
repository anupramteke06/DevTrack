
# DevTrack — Bug & Issue Management System

DevTrack is a full-stack MERN application that helps developers
track, prioritize, manage and resolve software development issues
through a centralized dashboard.

## Problem Statement

Managing bugs and feature requests through scattered notes and
spreadsheets makes tracking development progress difficult.
DevTrack provides a centralized solution for organizing software
issues throughout their lifecycle.

## Features

- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Create, view, update and delete issues
- Issue priority, status and category management
- Search, filtering, sorting and pagination
- Dashboard analytics
- User-specific issue access
- Input validation and centralized error handling
- Responsive user interface
- Automated API integration testing

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| API Integration | Axios |
| Testing | Supertest, Node.js Test Runner |
| Version Control | Git, GitHub |
| AI Development | Code0 |

## Application Architecture

```mermaid
flowchart TD
    A[React Frontend] <--> B[Axios REST API]
    B <--> C[Express Routes]
    C --> D[Authentication and Validation Middleware]
    D --> E[Controllers]
    E --> F[Services]
    F --> G[Mongoose Models]
    G <--> H[(MongoDB Atlas)]
    E -.-> I[Centralized Error Handler]
```

The application follows a layered architecture that separates
request handling, business logic and database operations for
better maintainability and testability.

## Installation and Setup

### Prerequisites

- Node.js 24 LTS recommended
- npm
- Git
- MongoDB Atlas account or MongoDB instance

### Clone the Repository

```bash
git clone https://github.com/anupramteke06/DevTrack.git
cd DevTrack
```

### Backend Setup

```bash
cd server
npm ci
cp .env.example .env
```

Configure the following environment variables:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Generate a secure JWT secret:

```bash
openssl rand -hex 32
```

Configure MongoDB Atlas database credentials and IP access
permissions before starting the server.

```bash
npm run dev
```

Backend: http://localhost:5001

### Frontend Setup

Open another terminal from the project root:

```bash
cd client
npm ci
cp .env.example .env
```

Configure the frontend environment variable:

```env
VITE_API_URL=http://localhost:5001/api
```

Start the frontend:

```bash
npm run dev
```

Frontend: http://localhost:5173

Register a new account to begin using DevTrack.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Health check |
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/me | Current user |
| POST | /api/issues | Create issue |
| GET | /api/issues | List and filter issues |
| GET | /api/issues/:id | Retrieve issue |
| PATCH | /api/issues/:id | Update issue |
| DELETE | /api/issues/:id | Delete issue |
| GET | /api/dashboard/stats | Dashboard statistics |

Protected endpoints require a Bearer JWT token.

## Application Screenshots

### Login

![Login](docs/screenshots/login.png)

### Registration

![Registration](docs/screenshots/registration.png)

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Issue Management

![Issues](docs/screenshots/issues.png)

### Create Issue

![Create Issue](docs/screenshots/create-issue.png)

### Edit Issue

![Edit Issue](docs/screenshots/edit-issue.png)

## Automated Testing

The backend includes 20 individual API integration test cases.

Test coverage includes:

- Registration and authentication
- Password hashing
- Invalid credentials
- Duplicate email handling
- Unauthorized access
- Issue CRUD operations
- Search and filtering
- Dashboard statistics
- Cross-user authorization
- Invalid input handling

Run the tests:

```bash
cd server
npm test
```

Result: All 20 individual test cases passed.

Tests use an isolated temporary MongoDB database to avoid
modifying application data.

## AI-Assisted Development with Code0

Code0 was used during development for the following tasks:

1. Backend architecture and dependency analysis.
2. Authentication workflow and request tracing.
3. Authentication security and maintainability review.
4. Issue ownership and authorization analysis.

These tasks were performed across three completed Code0
interactions. Explanations were independently checked against
the source code and automated test results.

Detailed findings, independent verification, outcomes and
screenshots are available in:

[Code0 Development Experience](docs/code0-experience.md)

## Development Challenges

| Challenge | Resolution |
|---|---|
| Malformed MongoDB URI | URL-encoded database password |
| HTTP 403 on port 5000 | Changed backend port to 5001 |
| Express router initialization error | Corrected route initialization |
| MongoDB network access error | Updated Atlas IP access permissions |
| Test cleanup permission error | Used document-level cleanup |
| Mongoose deprecation warning | Updated findOneAndUpdate options |
| Nodemon dependency vulnerabilities | Migrated to native Node.js watch mode |

## Known Limitations

- Designed for individual developers rather than teams.
- No email verification or password reset functionality.
- No real-time collaboration.
- JWT authentication uses browser session storage.
- Logout does not implement server-side token revocation.
- Integration tests require MongoDB connectivity.

## Future Improvements

- Team collaboration and role-based access
- Issue assignment
- Comments and activity history
- Kanban board
- Email notifications
- CI/CD integration

## Author

Anup Ramteke

Developed as a practical software development assessment for
the Software Developer Intern position at Frigga Cloud.
