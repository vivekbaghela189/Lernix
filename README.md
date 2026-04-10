# LerniX

LerniX is a modern campus learning and placement preparation platform built with Next.js. It is designed to bring academic progress, curated study resources, peer learning, and career readiness into one product.

The project combines a marketplace-inspired learning experience with role-based dashboards for students, instructors, and admins. The current version focuses on clean UI, mock campus workflows, and an AI-assisted roadmap flow for student planning.

## Overview

LerniX is built around a simple idea: students should not need separate tools for syllabus tracking, notes, roadmap planning, mentor discovery, and placement preparation.

This project includes:

- A polished landing page inspired by modern course platforms
- Student, instructor, and admin dashboard entry points
- Semester-based syllabus tracking
- Resource browsing for notes, videos, and question banks
- Placement prep and roadmap-focused student flows
- AI roadmap integration with a structured fallback experience

## Key Features

### Student Experience

- Semester-aware dashboard
- Subject progress tracking
- Resource stack for notes, videos, and question banks
- Placement preparation view
- Community and peer-learning sections
- AI roadmap page for guided planning

### Instructor Experience

- Dedicated instructor dashboard
- Course and resource management entry points
- Student progress monitoring flow

### Admin Experience

- Admin dashboard
- User management and reporting entry points
- Course settings and operational overview sections

### Product / UX

- Clean, responsive UI built with Tailwind CSS
- Reusable Radix-based UI components
- Marketplace-style landing and course presentation
- Role-based dashboard layout

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Radix UI
- Lucide React
- Prisma
- Genkit

## Project Structure

```text
src/
  app/
    page.tsx                         # Landing page
    login/page.tsx                   # Login page
    signup/page.tsx                  # Signup page
    dashboard/
      student/                       # Student dashboard and subpages
      instructor/                    # Instructor dashboard
      admin/                         # Admin dashboard
  components/
    dashboard/                       # Dashboard layout and shared dashboard UI
    layout/                          # Navbar and shared layout pieces
    ui/                              # Reusable UI components
  lib/
    mock-data.ts                     # Mock academic and platform data
    utils.ts                         # Utility helpers
  ai/
    flows/                           # AI roadmap-related logic
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start the local development server
- `npm run build` - Create a production build
- `npm run start` - Run the production server
- `npm run typecheck` - Run TypeScript checks
- `npm run genkit:dev` - Start Genkit in development mode
- `npm run genkit:watch` - Start Genkit in watch mode

## Main Routes

- `/` - Landing page
- `/login` - Login page
- `/signup` - Signup page
- `/dashboard/student` - Student dashboard
- `/dashboard/student/syllabus` - Student syllabus page
- `/dashboard/student/resources` - Student resources page
- `/dashboard/student/roadmap` - Student roadmap page
- `/dashboard/student/connect` - Student community page
- `/dashboard/student/placement` - Student placement prep page
- `/dashboard/instructor` - Instructor dashboard
- `/dashboard/admin` - Admin dashboard

## Environment Notes

This project includes `.env` usage and Prisma setup. If you plan to extend the backend or AI flows, make sure your environment variables are configured correctly before running those features.

Depending on your setup, AI-specific functionality may require provider keys and additional configuration.

## Current Status

The current version is best described as a strong frontend/product prototype with structured role-based flows.

What is already in place:

- Clean landing page and dashboard UI
- Student workflow with multiple subpages
- Mock academic/resource/placement data
- AI roadmap integration points

What is still mock or incomplete:

- Real authentication
- Full backend/data persistence
- Complete instructor/admin operations
- Production-ready resource uploads and course management

## Why This Project Stands Out

LerniX is not just a dashboard demo. It is positioned as a campus product concept that connects:

- Learning progress
- Resource discovery
- Career planning
- Placement preparation
- Multi-role academic workflows

That makes it useful as:

- A portfolio project
- A college major project
- A base for a real edtech product

## Development Notes

- The UI currently uses mock data from [src/lib/mock-data.ts](C:\Users\Vivek Singh\OneDrive\Desktop\lernix\lernix\src\lib\mock-data.ts).
- The student dashboard is the most developed part of the product.
- The README reflects the current codebase, not a fully production-complete platform.

## Future Improvements

- Add real authentication and authorization
- Connect Prisma models to live dashboard data
- Improve instructor and admin flows
- Add search, filtering, and sorting for courses/resources
- Add real progress persistence
- Improve AI roadmap personalization using saved learner profiles

## Author

Built by Vivek Singh.

If you want, this README can be extended further into a portfolio-ready version with screenshots, architecture notes, and deployment instructions.
