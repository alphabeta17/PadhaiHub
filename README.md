<div align="center">

# 📚 PadhaiHub

### From classroom to revision. One connected academic workspace.

A lecture-centric Academic Operating System designed to connect teaching, attendance, classroom notes and supplementary learning resources in one unified platform.

![Status](https://img.shields.io/badge/Status-In%20Development-ED4015?style=flat-square)
![React](https://img.shields.io/badge/React-Frontend-161616?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Backend-116B61?style=flat-square&logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791?style=flat-square&logo=postgresql&logoColor=white)

[Overview](#-overview) · [Features](#-features) · [Architecture](#-architecture) · [Tech Stack](#-technology-stack) · [Roadmap](#-development-roadmap)

</div>

---

## 🎯 Overview

PadhaiHub addresses a fundamental problem in education: classroom knowledge is fragmented across whiteboards, attendance registers, notes, videos and external resources.

Instead of treating these as independent tools, PadhaiHub organizes them around a single **Lecture Session**. Teachers teach and capture classroom content, students record attendance and revisit lessons, and relevant supplementary resources are connected to the same academic context.

The primary goal is to build a reliable **Lecture-to-Revision Pipeline**, not another generic ERP.

> **Project status:** Architecture and MVP roadmap defined. Features below describe the intended product, not a claim that they are already implemented.

## ✨ Features

| Module | Planned capabilities |
| --- | --- |
| 🖊️ Digital classroom | Touch-friendly browser whiteboard, drawings, text and lecture board capture |
| 📋 Attendance | Lecture-specific OTP attendance and attendance records |
| 📚 Lecture library | Saved classroom boards organized by course and lecture |
| 🎬 Resource discovery | Relevant YouTube videos and PDF resources based on lecture topics |
| 📝 Revision workspace | Review classroom material and supplementary resources together |
| 🔐 Authentication | Email OTP verification, JWT authentication and role-based access |
| 🏫 Academic management | Users, courses and enrollments |

## 👥 User roles

| Role | Responsibilities |
| --- | --- |
| **Admin** | Manage academic users, courses, enrollments and access permissions |
| **Teacher** | Start lectures, teach on the digital whiteboard, initiate attendance and publish lecture material |
| **Student** | Verify attendance, access saved lecture boards and explore related learning resources |

## 🔄 Lecture-to-Revision Workflow

1. A teacher selects a course and starts a lecture.
2. The system creates a unique `Lecture_ID`.
3. Students record attendance using the lecture-specific OTP.
4. The teacher uses the browser-based whiteboard during the session.
5. At lecture completion, the board state is saved and an image is exported.
6. The teacher records the topics covered.
7. Relevant supplementary resources are retrieved and associated with the lecture.
8. Students revisit the lecture, classroom board and resources from their portal.

## 🏗️ Architecture

### Lecture-centric design

The Lecture Session is the central anchor connecting attendance, classroom content and supplementary resources.

```mermaid
flowchart TD
    T[Teacher Portal] --> L[Lecture Session / Lecture_ID]
    L --> A[OTP Attendance]
    L --> W[Tldraw Whiteboard]
    L --> E[End Lecture / Topics Covered]
    A --> DB[(PostgreSQL)]
    W --> DB
    W --> S[Object Storage]
    E --> R[Resource Discovery]
    R --> DB
    DB --> API[Express API]
    S --> API
    API --> ST[Student Portal / Revision]
```

### Data and storage

- **PostgreSQL:** relational academic metadata and attendance records.
- **JSONB:** serialized whiteboard state associated with lecture sessions.
- **Object storage:** exported board images, PDFs and uploaded presentations; binary files are not stored directly in PostgreSQL.
- **Resource discovery:** existing resource catalog or YouTube API, queried using lecture topics.

### Foundational data model

```mermaid
erDiagram
    USERS ||--o{ ENROLLMENTS : has
    COURSES ||--o{ ENROLLMENTS : contains
    COURSES ||--o{ LECTURES : includes
    USERS ||--o{ LECTURES : teaches
    LECTURES ||--o{ ATTENDANCE : records
    USERS ||--o{ ATTENDANCE : submits
    LECTURES ||--o{ LECTURE_BOARDS : captures
    LECTURES ||--o{ LECTURE_RESOURCES : links
```

The diagram is a proposed conceptual model, not a finalized database migration.

## 🛠️ Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS |
| Digital whiteboard | Tldraw |
| Backend | Node.js, Express |
| Database | Aiven PostgreSQL, JSONB |
| File storage | AWS S3 or Cloudinary (selection pending) |
| Authentication | JWT, Nodemailer, email OTP |
| Resource discovery | Resource database or YouTube API |
| Architecture | Full-stack monorepo |

## 📁 Proposed Repository Structure

```text
PadhaiHub/
├── apps/
│   ├── web/                 # React frontend and role-based portals
│   └── api/                 # Express backend
├── packages/                # Shared utilities and contracts
├── database/                # Schema and migrations
├── docs/                    # Architecture and developer documentation
├── assets/                  # Brand assets
├── .env.example             # Environment variable template
├── .gitignore
└── README.md
```

This layout is a proposed convention; actual repository paths may differ.

## 🚀 Getting Started

### Prerequisites

- Node.js and a compatible package manager
- PostgreSQL database
- SMTP credentials for OTP email delivery
- Object storage credentials for lecture exports
- YouTube API credentials if external discovery is enabled

### Local development

Clone your PadhaiHub repository, install dependencies using the package manager specified by its lockfile, configure environment variables, apply database migrations and start the frontend and backend using the repository's development scripts.

Exact clone URLs, commands, ports and runtime versions will be documented once the repository configuration is finalized.

### Suggested environment variables

```dotenv
DATABASE_URL=
JWT_SECRET=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
STORAGE_BUCKET=
YOUTUBE_API_KEY=
```

These are proposed names; adapt them to the actual application configuration. Never commit real credentials or `.env` files.

## 🎨 Design System

PadhaiHub uses a compact, warm and modern interface with clear navigation, subtle borders and restrained rounded corners.

| Token | Value | Usage |
| --- | --- | --- |
| Vermilion | `#ED4015` | Brand identity and accents |
| Warm Ivory | `#FFF8E8` | Main background |
| Ink | `#161616` | Primary text |
| Deep Teal | `#116B61` | Progress and success |
| Peach | `#FFE3D6` | Selected states |
| Stone | `#E6E2DA` | Borders |
| White | `#FFFFFF` | Content surfaces |
| Midnight | `#121212` | Dark mode background |

**Typography:** Inter for interface text and headings; Source Serif 4 for academic reading material.

## 🗺️ Development Roadmap

| Phase | Target | Planned deliverables |
| --- | --- | --- |
| 01 — Foundation | Weeks 1–2 | Monorepo, authentication, RBAC and foundational schema |
| 02 — Classroom MVP | Weeks 3–5 | Teacher whiteboard, lecture capture, board exports and student view |
| 03 — Attendance | Week 6 | Lecture-specific OTP and attendance integration |
| 04 — Resources | Weeks 7–8 | Topic tagging and supplementary resource discovery |
| 05 — Expansion | Post-launch | Syllabus tracking, assignment deadlines and campus events |

These are planning targets, not release commitments.

### Scope boundaries

- Prioritize classroom knowledge retention before administrative expansion.
- Use a touch-optimized web application rather than native smartboard applications.
- Exclude real-time friend geolocation.
- Defer marks management, generic event registrations and syllabus uploads until the core workflow is stable.

## 🔒 Security & Privacy

Recommended implementation requirements include server-side role and enrollment checks, expiring OTPs, rate limiting, secure JWT handling, private lecture storage, validated uploads and minimal collection of student information. These requirements must be verified before production deployment.

## 🤝 Contributing

Contributions should align with the lecture-to-revision roadmap.

1. Open an issue describing the proposed change or bug.
2. Fork the repository and create a focused branch.
3. Implement the change and add relevant tests.
4. Submit a pull request describing the change and verification steps.

## 📄 License

A project license has not been specified. Refer to the repository's `LICENSE` file once one is selected. Third-party dependencies remain subject to their respective licenses.

---

<div align="center">

**PadhaiHub** · Making classroom knowledge accessible beyond the classroom.

</div>
