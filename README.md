# Medical Management Dashboard

## Project Description

This application is a simulated dashboard for handling patients and tasks for a clinical environment. It contains a login and registration screens and a dashboard accessible for logged users. In it's current form it has the functionality to create users, log them in, get paginated patients lists, get tasks lists, create patients and tasks, as well as deleting them and updating there status.

## Tech Stack

### Backend (API)

- **Framework**: NestJS - modern node framework for APIs.
- **Language**: TypeScript - For type-safe development.
- **Authentication**: Passport with JWT strategy - For secure user authentication and authorization.
- **API Documentation**: Swagger - For API docs and testing.
- **Security**: bcrypt for password hashing.
- **Testing**: Jest - For unit and e2e testing.

### Frontend

- **Framework**: React.
- **Build Tool**: Vite.
- **UI Library**: Material-UI (MUI) - For out of the box components.
- **Routing**: React Router - For client-side routing and navigation.
- **Forms**: React Hook Form - For efficient form handling and validation.
- **HTTP Client**: Axios - For making API requests to the backend.

### Deployment & Infrastructure

- **Containerization**: Docker/Compose - For packaging applications into containers.
- **Web Server**: Nginx - For serving the production frontend build and proxying API requests.
- **Database**: SQLite with TypeORM - Simpler to setup and could potentially handle a low demanding data environment. Given the time constraints it was a compromise to speed development.

### Development Tools (code quality)

- **Linting**: ESLint - For code quality and consistency.
- **Formatting**: Prettier - For automatic code formatting.
- **Package Manager**: npm - For managing dependencies.
- **Version Control**: Git.

### Architecture Overview

- **Monorepo Structure**: Separate api and frontend directories for backend and frontend code.
- **Production Setup**: Backend runs on port 4001, frontend on port 80 (via Nginx), with API proxying for api routes.
- **Development Setup**: Use npm run dev for local development (frontend on port 5173, backend with hot reload).

## Setup Instructions

### Running Locally (Development)

#### Prerequisites

- Node.js (v18 or later)
- npm
- Git

#### Backend Setup

1. Navigate to the `api` directory:
   ```bash
   cd api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run start:dev
   ```
   - The API will run on `http://localhost:4001`
   - Swagger documentation available at `http://localhost:4001/api`

#### Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   - The frontend will run on `http://localhost:5173`
   - It proxies API requests to `http://localhost:4001`

#### Alternative: Using the Shared Script

From the project root, you can run both backend and frontend simultaneously:

1. Install dependencies for both:
   ```bash
   npm install
   cd api && npm install && cd ../frontend && npm install && cd ..
   ```
2. Start both services:
   ```bash
   npm run dev
   ```
   - This uses `concurrently` to run the API and frontend in parallel.
   - Frontend: `http://localhost:5173`
   - API: `http://localhost:4001`

### Running with Docker Compose (Production)

#### Prerequisites

- Docker
- Docker Compose

#### Setup

1. Ensure you are in the project root directory.
2. Build and start the containers:
   ```bash
   docker-compose up --build
   ```
   - This will build the images and start the services.
   - Frontend: `http://localhost` (port 80)
   - API: `http://localhost:4001` (Swagger at `http://localhost:4001/api`)

#### Stopping the Containers

```bash
docker-compose down
```

#### Notes

- The database (SQLite) is persisted in the API container.
- For development changes, rebuild with `docker-compose up --build`.

## Environment Variables

Copy `api/.env.example` to `api/.env` and fill in the required values:

- `SECRET_KEY`: A secret string for JWT token signing (required).
- `FRONTEND_BASE_URL`: The URL of the frontend for CORS (optional, defaults allow all in dev).
- `PORT`: The port for the API server (optional, defaults to 4001).

## Database Schema Explanation

The application uses SQLite with TypeORM. Key entities:

- **User**: Stores user credentials (email, password hash).
- **Patient**: Patient details (name, age, etc.).
- **Task**: Tasks associated with patients (description, status).
  Relationships: Tasks belong to Patients, Users are authenticated separately.

## Assumptions + Known Limitations

- SQLite is used for simplicity; not suitable for high concurrency or large datasets.
- Authentication is basic JWT; no refresh tokens or advanced security.
- Frontend assumes API is available; no offline handling.
- CORS is configured for development; adjust for production.
- No rate limiting or advanced validation beyond basic checks.
- Frontend design is basic. Serves as a vector for testing the API. It also does not use Typescript (unlike the API that does), a compromise in other to complete all tasks necessary.
- Better sanitization on both frontend and API is necessary, as well as improving XSS protection.
- Since queries are simple not much optimization were needed.
- No password reset is present.
- Task date validation is very basic

## What You'd Improve with More Time

- Switch to a production database (e.g., PostgreSQL).
- Add more tests (unit, integration, e2e).
- Implement refresh tokens and better auth flow.
- Implement SSO.
- Add input sanitization on frontend as well.
- Improve UI/UX with better error handling and loading states.
- Implement caching and optimization for performance.
- implement password reset logic.
- Implement joins on the queries that needs fields from other tables and index them.
- Add TS to the frontend as well.
- Add a date picker for tasks and better validations.
