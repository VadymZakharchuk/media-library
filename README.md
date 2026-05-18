# Media Library Management System

A modern full-stack web application for managing, previewing, and organizing media files (images, videos, audio tracks, and documents). Built as a full-stack monorepo powered by Nx.

## Features

- Full-Stack GraphQL API: Robust backend architecture handling complex media metadata, relations, and operations using type-safe queries and mutations.
- Dynamic Media Preview: Custom HTML5 video and audio streaming players integrated into Vue 3 modal dialogs with strict lifecycle management.
- File Organization & Metadata: Advanced server-side database categorization using tags, marking favorites, and tracking precise file metadata (size, MIME type, creation dates).
- Internationalization (i18n): Complete localization supporting English (en) and Ukrainian (ua).
- End-to-End Type Safety: Unified architecture mapping backend database models and GraphQL schemas directly into Vue frontend components.

## Tech Stack

- Monorepo Management: Nx Workspace
- Backend: Node.js, Fastify/Express, GraphQL (Apollo Server / Yoga), TypeScript, Prisma ORM (or your preferred ORM).
- Database: PostgreSQL (Containerized via Docker).
- Frontend: Vue 3 (Composition API, script setup), TypeScript, Pinia, Vue Router, Vue I18n.
- UI Framework: PrimeVue & Tailwind CSS.
- API Integration: GraphQL & Apollo Client.

---

## Getting Started

### 1. Prerequisites
Make sure you have Node.js and Docker Desktop installed.

### 2. Environment Setup
Clone the repository and look for the .env.example file in your root or server directory. Clone it to create your local environment file using this command:
cp .env.example .env

### 3. Spin Up the Database
Launch the pre-configured PostgreSQL instance inside a background Docker container using this command:
docker compose up -d

### 4. Install Dependencies
Install all package dependencies for the entire Nx monorepo using this command:
npm install

### 5. Run the Application
To launch the developmental servers using Nx, run the targeted apps (adjust project names based on your workspace setup):

To start the frontend application:
npx nx serve frontend

To start the backend API server:
npx nx serve backend

---

## Useful Nx Commands

Explore your monorepo dependency graph visually: npx nx graph
Run linting or typechecking across apps: npx nx lint

---

## Project Status / Roadmap

- [x] Full-Stack GraphQL API Base & Schema Design
- [x] UI/UX Media Gallery Layout & Context Menus
- [x] Dynamic Media Previewers (Image/Audio/Video DOM lifecycle synchronization)
- [x] Multi-language support (i18n)
- [ ] Complete File CRUD actions (Upload, Rename, Delete API integration) - In Progress
- [ ] User Authorization & JWT Module (Backend & Frontend token handling) - Planned