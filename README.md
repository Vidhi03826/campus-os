# CampusOS — Intelligent Campus Recruitment & Placement Platform

**A full-stack recruitment ecosystem designed to connect students, recruiters, and placement administrators through secure workflows, resume intelligence, and data-driven career discovery.**

<p align="center">

**React · Spring Boot · Java 17 · MySQL · Redis · Docker · JWT**

</p>

CampusOS is a centralized campus recruitment and placement management platform that streamlines the journey from discovering an opportunity to managing the recruitment process.

It provides dedicated experiences for students, recruiters, and placement administrators, with role-based access control, structured recruitment workflows, resume analysis, and a scalable backend architecture.

The project is being developed with an emphasis on production-oriented engineering practices, maintainable architecture, security, automated testing, and a polished user experience.

---

## Table of Contents

- [The Problem](#the-problem)
- [Our Solution](#our-solution)
- [Platform Capabilities](#platform-capabilities)
- [What Makes CampusOS Different](#what-makes-campusos-different)
- [System Architecture](#system-architecture)
- [Technology Stack](#technology-stack)
- [Resume Intelligence](#resume-intelligence)
- [Authentication and Security](#authentication-and-security)
- [Database and Infrastructure](#database-and-infrastructure)
- [API Documentation](#api-documentation)
- [Getting Started](#getting-started)
- [Testing and Code Quality](#testing-and-code-quality)
- [Engineering Decisions](#engineering-decisions)
- [Development Roadmap](#development-roadmap)
- [Project Structure](#project-structure)
- [Author](#author)

---

## The Problem

Traditional campus recruitment processes often involve fragmented communication, manual resume screening, disconnected job listings, and limited visibility into application progress.

This creates challenges for all stakeholders:

- **Students:** Difficulty discovering relevant opportunities and understanding how well their profiles match job requirements.
- **Recruiters:** Time-consuming job management and applicant review processes.
- **Placement administrators:** Limited centralized visibility and manual recruiter verification and platform management.

## Our Solution

CampusOS brings these workflows into one unified platform.

| Stakeholder | Value delivered |
|---|---|
| Students | Job discovery, applications, profile management, and resume intelligence |
| Recruiters | Company onboarding, job publishing, and applicant management |
| Administrators | Recruiter verification, platform oversight, and user and job management |

The platform follows a role-based architecture in which each stakeholder accesses capabilities appropriate to their responsibilities.

---

## Platform Capabilities

### 1. Student Portal

A centralized space for students to manage their placement journey.

- Discover and explore available job opportunities.
- View job descriptions and eligibility-related information.
- Save interesting opportunities.
- Apply for jobs.
- Track application status.
- Manage student profiles.
- Upload, manage, and download resumes.
- Analyze resumes against selected job opportunities.
- Identify matched and missing skills.

### 2. Recruiter Portal

A dedicated workspace for recruiters to manage hiring activities.

- Register and create company profiles.
- Submit recruiter verification requests.
- Manage recruiter onboarding status.
- Create and manage job postings.
- Publish opportunities after the required verification.
- Review applicants for job openings.
- Update application statuses.

### 3. Administrator Portal

A centralized administrative interface for platform governance.

- Review recruiter verification requests.
- Approve or reject recruiter applications.
- Manage platform users.
- Manage job listings.
- Monitor platform activity and analytics.
- Perform protected administrative operations.

### 4. Recruitment Workflow

CampusOS supports a structured recruitment lifecycle:

1. Recruiter registers and submits company information.
2. Administrator reviews the verification request.
3. Approved recruiters gain access to authorized job-management operations.
4. Recruiters create and publish job opportunities.
5. Students discover and apply for relevant jobs.
6. Recruiters review applications and update their status.
7. Students track their application progress.

---

## What Makes CampusOS Different?

CampusOS is designed to go beyond a basic job-listing application.

| Engineering capability | Implementation |
|---|---|
| Multi-role platform | Student, Recruiter, and Admin experiences |
| Secure access | JWT authentication and role-based authorization |
| Recruiter governance | Verification and approval workflow |
| Recruitment lifecycle | Job publishing, applications, and status management |
| Resume intelligence | PDF extraction and job-specific skill analysis |
| Persistent data | MySQL and Spring Data JPA |
| Caching infrastructure | Redis |
| Database versioning | Flyway migrations |
| Containerized environment | Docker and Docker Compose |
| Automated testing | JUnit and Mockito |

The focus is on combining meaningful product functionality with backend engineering, security, and maintainability.

---

## System Architecture

CampusOS follows a layered full-stack architecture.

```mermaid
flowchart TB
    U[Students / Recruiters / Admins]
    FE[React + Vite Frontend]
    API[Spring Boot REST API]
    SEC[Spring Security + JWT]
    SVC[Service Layer]
    REPO[Spring Data JPA Repositories]
    DB[(MySQL Database)]
    REDIS[(Redis)]
    RES[Resume Intelligence]
    PDF[PDF Text Extraction]
    MATCH[Skill Identification and Matching]

    U --> FE
    FE --> API
    API --> SEC
    SEC --> SVC
    SVC --> REPO
    REPO --> DB
    SVC --> REDIS
    SVC --> RES
    RES --> PDF
    PDF --> MATCH
    MATCH --> SVC
```

### Backend Architecture

The backend separates responsibilities into distinct layers:

- **Controller layer:** Handles HTTP requests and responses.
- **Service layer:** Implements application and business logic.
- **Repository layer:** Handles database interactions.
- **Entity layer:** Represents persistent domain models.
- **DTO layer:** Defines structured request and response contracts.
- **Security layer:** Handles authentication and authorization.
- **Exception handling:** Provides consistent handling of application errors.

This separation helps keep business logic independent of HTTP handling and database implementation details.

### Frontend Architecture

The frontend uses React and Vite, with a component-based approach.

- Role-specific application experiences.
- Reusable UI components.
- API integration layer.
- Authentication context and protected routes.
- Responsive layouts and interactive interfaces.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS, CSS |
| Backend | Java 17, Spring Boot, Spring MVC |
| API | RESTful APIs |
| Security | Spring Security, JWT |
| ORM | Hibernate, Spring Data JPA |
| Database | MySQL |
| Caching | Redis |
| Database migrations | Flyway |
| PDF processing | Apache PDFBox |
| Infrastructure | Docker, Docker Compose |
| API documentation | Springdoc OpenAPI, Swagger UI |
| Backend testing | JUnit 5, Mockito, Maven |
| Frontend quality | ESLint, Vite production build |
| Version control | Git, GitHub |
| CI | GitHub Actions |

---

## Resume Intelligence

One of the key capabilities implemented in CampusOS is Resume Intelligence.

It helps students understand how their uploaded resume aligns with the requirements of a particular job.

### Processing Pipeline

```mermaid
flowchart TD
    A[Student uploads PDF resume]
    B[Resume storage]
    C[PDF text extraction]
    D[Resume text validation]
    E[Skill identification]
    F[Extract job requirements]
    G[Compare resume and job skills]
    H[Calculate match score]
    I[Identify missing skills]
    J[Generate recommendations]
    K[Return analysis to frontend]

    A --> B --> C --> D --> E
    E --> G
    F --> G
    G --> H --> I --> J --> K
```

### Current Implementation

- PDF text extraction using Apache PDFBox.
- Validation for empty or invalid resume content.
- Recognition of skills from extracted resume text.
- Extraction of recognized skills from job titles and descriptions.
- Comparison of resume skills with job requirements.
- Calculation of a percentage-based match score.
- Identification of matched and missing skills.
- Generation of skill-based recommendations.

### Explainable Matching

Instead of returning only a percentage, Resume Intelligence provides supporting information:

- **Match score:** Percentage of recognized required skills found in the resume.
- **Matched skills:** Skills identified in both the resume and job requirements.
- **Missing skills:** Recognized job requirements not found in the resume.
- **Recommendations:** Suggestions based on the missing skills.

**Important implementation detail:** The current Resume Intelligence implementation uses rule-based skill identification and matching. It is not yet an LLM-powered or machine-learning model. AI-powered semantic job matching is part of the development roadmap.

---

## Authentication and Security

CampusOS uses Spring Security and JWT-based authentication.

Security-related engineering includes:

- Authentication using JSON Web Tokens.
- Role-based authorization for different user categories.
- Protected frontend routes.
- Backend authorization for restricted operations.
- Separation of student, recruiter, and administrator capabilities.
- Environment-based configuration for sensitive credentials.

Authentication and authorization are enforced on the backend; frontend route protection is not treated as a replacement for server-side security.

---

## Database and Infrastructure

### MySQL

MySQL is used as the primary relational database for persistent application data.

Spring Data JPA and Hibernate handle entity persistence and database interactions.

### Flyway

Flyway manages versioned database migrations, making schema evolution more structured and reproducible.

### Redis

Redis is integrated into the infrastructure for caching-related functionality.

### Docker

Docker and Docker Compose provide a containerized local development environment for application infrastructure.

---

## API Documentation

CampusOS exposes REST APIs through the Spring Boot backend.

The resume-analysis endpoint currently implemented is:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/students/me/resume/analyze` | Analyze the authenticated student's uploaded resume against a selected job |

**Example request:**

```json
{
  "jobId": 1
}
```

The endpoint returns structured analysis information, including job details, recognized skills, matched skills, missing skills, match percentage, and recommendations.

API documentation is integrated using Springdoc OpenAPI / Swagger UI.

---

## Getting Started

### Prerequisites

Ensure the following tools are installed:

- Java 17
- Node.js and npm
- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Vidhi03826/campus-os.git
cd campus-os
```

### 2. Configure environment variables

Configure the required application and infrastructure settings using your local environment configuration.

Do not commit `.env` files, JWT secrets, database passwords, or other credentials.

### 3. Start infrastructure

```bash
docker compose up -d
```

### 4. Start the backend

From the project root:

```powershell
.\mvnw.cmd spring-boot:run
```

### 5. Start the frontend

```powershell
cd frontend
npm install
npm run dev
```

Use the configured frontend and backend ports for local access.

---

## Testing and Code Quality

Testing is an important part of CampusOS development.

### Backend testing

The backend uses JUnit 5 and Mockito for automated tests.

Run the test suite:

```powershell
.\mvnw.cmd test
```

### Latest verified test results

**December 24, 2026**

| Metric | Result |
|---|---:|
| Total tests | 24 |
| Passed | 24 |
| Failures | 0 |
| Errors | 0 |
| Skipped | 0 |
| Maven build | SUCCESS |

Resume Intelligence test coverage includes:

- PDF text extraction.
- Skill matching.
- Match-score calculation.
- Invalid job ID handling.
- Empty resume text validation.
- Missing and unpublished jobs.
- Null company handling.
- Zero recognized skills.
- Short-skill matching edge cases.

### Frontend quality

The frontend has also previously passed ESLint validation and a Vite production build. These checks should be rerun after subsequent frontend changes.

---

## Engineering Decisions

A few design choices guide the implementation:

**1. Role-based separation**

Students, recruiters, and administrators have different responsibilities. Their workflows and permissions are separated rather than combined into a single generic interface.

**2. Layered backend design**

Controllers, services, repositories, entities, and DTOs have distinct responsibilities to improve maintainability and testability.

**3. Database migration management**

Flyway provides version-controlled database schema changes rather than relying on undocumented manual database modifications.

**4. Explainable resume analysis**

Resume analysis provides matched and missing skills alongside the match score, making the result more useful and understandable.

**5. Automated testing**

JUnit and Mockito are used to validate business logic and catch regressions as new capabilities are added.

---

## Development Roadmap

CampusOS is being developed incrementally, with a focus on functionality, reliability, and product quality.

| Milestone | Scope | Status |
|---|---|---|
| Day 1 | Admin dashboard and portal workflow verification | Completed |
| Day 2 | Resume upload, PDF parsing, and Resume Intelligence | Completed |
| Day 3 | AI-powered job matching with explainable scores | In progress / Upcoming |
| Day 4 | Skill-gap analysis and recruiter intelligence | Planned |
| Day 5 | Security, backend integration, and E2E testing | Planned |
| Day 6 | UI/UX, responsiveness, and performance | Planned |
| Day 7 | Docker, CI/CD, deployment, and GitHub polish | Planned |

Future enhancements include semantic job matching, richer skill analysis, improved recruitment insights, and production deployment.

---

## Project Structure

```text
campus-os/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── ...
│   └── package.json
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/vidhi/campusos/
│   │   │       ├── controller/
│   │   │       ├── service/
│   │   │       ├── repository/
│   │   │       ├── entity/
│   │   │       ├── dto/
│   │   │       └── ...
│   │   └── resources/
│   │       └── db/migration/
│   │
│   └── test/
│       └── java/
│
├── docker-compose.yml
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

*The tree illustrates the major project areas; individual packages and files may evolve during development.*

---

## Author

**Vidhi Nema**

B.Tech. Information Technology  
Jabalpur Engineering College

- GitHub: [@Vidhi03826](https://github.com/Vidhi03826)
- Project: [CampusOS](https://github.com/Vidhi03826/campus-os)

---

<p align="center">

**CampusOS — Making campus recruitment more connected, transparent, and intelligent.**

</p>
## Day 3 � Job Recommendation & Matching Engine

Implemented a deterministic, explainable job-matching system.

### Features
- Personalized job recommendations based on student profile skills.
- Resume-based skill extraction and matching.
- Combines resume skills with profile skills, avoiding duplicates.
- Calculates job match percentages based on recognized required skills.
- Displays matched and missing skills for each job.
- Ranks recommendations by match score and other deterministic tie-breakers.
- Graceful fallback to profile skills when resume extraction is unavailable.
- Integrated recommendations into the Student Dashboard and Discover Jobs page.

### Technical Implementation
- Java and Spring Boot backend.
- React frontend integration.
- Reusable skill normalization and matching service.
- REST endpoint: `GET /api/students/me/job-matches`
- Unit and integration testing.

### Verification
- Backend full test suite: passed.
- Frontend ESLint: passed.
- Frontend production build: passed.

Note: Matching is deterministic and skill-based, not semantic AI matching.
