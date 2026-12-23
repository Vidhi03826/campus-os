# CampusOS

**A full-stack campus recruitment and placement management platform.**

CampusOS brings students, recruiters, and placement administrators into one role-based system. Students discover jobs and manage applications, recruiters manage company listings and applicants, and administrators oversee recruiter verification, users, and job listings.

The project is built with **React, Spring Boot, MySQL, and Redis**, with JWT authentication, database migrations, Docker-based local infrastructure, and API documentation.

> **Development status:** Core student, recruiter, and admin workflows have been implemented and exercised locally. The project is in active development; intelligent resume analysis/matching, broader automated test coverage, and production hardening are not represented as completed features.

---

## Product overview

| Student | Recruiter | Administrator |
|---|---|---|
| Explore and view jobs | Create and manage job postings | Review recruiter applications |
| Save jobs and apply | Manage company profile | Approve or reject recruiters |
| Track application status | Review applicants | Manage users and job listings |
| Manage profile and resume | Update applicant status | View platform analytics |

### Key workflows

- **Recruiter onboarding:** Recruiters create a company profile and enter a pending-verification state. An administrator reviews and approves or rejects the request.
- **Job publishing:** Verified recruiters can create and publish jobs for their company.
- **Application lifecycle:** Students apply to opportunities and track their applications; recruiters review applicants and update application status.
- **Platform administration:** Administrators manage recruiter approvals, users, and job listings through protected operations.

---

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS, CSS |
| Backend | Java 17, Spring Boot, Spring MVC |
| Security | Spring Security, JWT, role-based authorization |
| Persistence | Spring Data JPA, Hibernate, MySQL |
| Caching / infrastructure | Redis, Docker, Docker Compose |
| Database migrations | Flyway |
| API documentation | Springdoc OpenAPI / Swagger UI |
| Quality | Maven, JUnit, ESLint, Vite build |
| CI | GitHub Actions |

---

## Architecture

```text
┌──────────────────────────────────────────────────────────────┐
│                       React + Vite                           │
│          Student Portal · Recruiter Portal · Admin            │
└──────────────────────────────┬───────────────────────────────┘
                               │ HTTP / REST
                               ▼
┌──────────────────────────────────────────────────────────────┐
│                    Spring Boot REST API                      │
│                                                              │
│  Controllers → Services → Repositories                       │
│       │           │            │                              │
│  Security      Business      JPA / Hibernate                 │
│  JWT + RBAC      Rules             │                          │
└─────────────────────────────────┼────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    ▼                           ▼
              ┌──────────┐                ┌──────────┐
              │  MySQL   │                │  Redis   │
              │  Data    │                │  Cache   │
              └──────────┘                └──────────┘
```

The backend follows a layered structure that separates HTTP handling, business logic, persistence, and security. Authorization and business constraints are enforced by the backend rather than relying only on frontend route visibility.

---

## Engineering highlights

- **Role-based access control:** Student, recruiter, and admin capabilities are protected through Spring Security and JWT-backed authentication.
- **Recruiter verification:** Company onboarding and recruiter approval are separate steps; job publishing is restricted to verified recruiters.
- **Ownership checks:** Recruiter job operations are scoped to the recruiter's company.
- **Persistent workflows:** Job, application, profile, and administrative changes are backed by MySQL.
- **Schema evolution:** Flyway migrations provide versioned database changes.
- **Containerized development:** Docker Compose runs the application infrastructure locally, including MySQL and Redis.
- **API-first integration:** The React application communicates with the Spring Boot backend through REST APIs.
- **Maintainable frontend:** Role-aware layouts, protected routes, and API modules separate navigation, page UI, and backend communication.

---

## API surface

The backend exposes REST endpoints grouped by domain. Representative administrative operations include:

| Operation | Endpoint |
|---|---|
| List pending recruiters | `GET /api/admin/recruiters/pending` |
| Verify recruiter | `PATCH /api/admin/recruiters/{id}/verify` |
| Reject recruiter | `PATCH /api/admin/recruiters/{id}/reject` |
| List jobs by status | `GET /api/admin/jobs?status={status}` |
| Close a job | `PATCH /api/admin/jobs/{id}/close` |
| Archive a job | `PATCH /api/admin/jobs/{id}/archive` |
| Platform analytics | `GET /api/admin/analytics` |
| List users | `GET /api/admin/users` |
| Activate / deactivate user | `PATCH /api/admin/users/{id}/activate` / `deactivate` |
| Unlock user | `PATCH /api/admin/users/{id}/unlock` |

Recruiter company-profile operations are exposed under `/api/recruiters/me/company`. Student, recruiter, and admin APIs are protected according to their role and ownership rules.

When the backend is running, API documentation is available at:

`http://localhost:8081/swagger-ui/index.html`

The exact host and port depend on the active application configuration.

---

## Repository layout

```text
campus-os/
├── frontend/                  # React + Vite application
│   └── src/
│       ├── api/               # API clients
│       ├── components/        # Shared UI and layouts
│       ├── context/           # Application context
│       └── pages/             # Student, recruiter, admin pages
├── src/
│   ├── main/java/             # Spring Boot application
│   └── main/resources/
│       └── db/migration/      # Flyway migrations
├── scripts/                   # Development / utility scripts
├── .github/workflows/         # CI workflows
├── docker-compose.yml
├── pom.xml
└── README.md
```

Some local development files may be excluded from version control through `.gitignore`.

---

## Run locally

### Prerequisites

- Java 17
- Node.js 22+
- npm
- Docker Desktop with Docker Compose
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Vidhi03826/campus-os.git
cd campus-os
```

### 2. Configure environment

Create your local environment configuration using the repository's `.env.example` as a reference. Supply your own database, JWT, and application settings.

**Do not commit `.env`, credentials, tokens, database dumps, or uploaded user files.**

### 3. Start infrastructure

```bash
docker compose up -d
```

Check container health:

```bash
docker compose ps
```

### 4. Start the backend

From the repository root:

```bash
./mvnw spring-boot:run
```

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

### 5. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite development server prints its local URL in the terminal.

---

## Quality checks

Run the backend tests from the repository root:

```powershell
.\mvnw.cmd clean test
```

Run frontend checks from `frontend/`:

```bash
npm run lint
npm run build
```

Run these checks before opening a pull request. CI configuration is part of the repository; its results should be treated as the source of truth for the current commit.

---

## Current scope and roadmap

### Implemented and exercised

- Student registration/login and protected student workflows.
- Student profile and resume file management.
- Job discovery, job details, saved-job and application workflows.
- Recruiter company-profile onboarding and pending verification.
- Admin recruiter approval/rejection.
- Verified recruiter job creation, publishing, management, and applicant-status updates.
- Admin job and user management.
- MySQL persistence, Flyway migrations, Redis/Docker development infrastructure.
- API documentation and frontend lint/build workflow.

### In progress / planned

- Resolve remaining edge cases in existing student-profile associations and saved-job flows.
- Expand integration and end-to-end test coverage across all roles.
- Complete Redis caching strategy and cache invalidation verification.
- Resume parsing, structured extraction, and actionable resume feedback.
- Explainable job matching and skill-gap insights.
- Production deployment, observability, and security hardening.
- Frontend performance improvements and final accessibility review.

Features in the roadmap are intentionally not presented as shipped functionality.

---

## Security and configuration

- Keep secrets in local environment configuration or a managed secrets store.
- Never commit real credentials, JWT secrets, personal resumes, uploaded files, or database backups.
- Validate authorization at the API boundary; frontend route guards are not a substitute for backend authorization.
- Use environment-specific configuration for local, test, and deployment environments.

---

## Contributing

Contributions and constructive feedback are welcome.

1. Create a focused feature branch.
2. Keep changes scoped and follow the existing project structure.
3. Add or update tests for behavior changes.
4. Run backend tests and frontend lint/build checks.
5. Open a pull request with a concise summary, screenshots for UI changes, and relevant test results.

---

## Author

**Vidhi Nema**  
B.Tech. Information Technology

[GitHub](https://github.com/Vidhi03826)

---

*CampusOS is an actively developed engineering project focused on building reliable, secure, and maintainable recruitment workflows—not just a collection of dashboard screens.*
