# Student Course Enrollment and Management System

An Angular + TypeScript project that demonstrates student/course management, enrollment workflows, routing, forms, dependency injection, and reusable UI utilities.

## Tech Stack

- Angular 21 (standalone components)
- TypeScript
- Angular Router
- Angular Forms (template-driven + reactive)
- HttpClient + RxJS Observables
- Static mock JSON data (`public/mock-data`)

> Note: Angular Material package installation is blocked in this environment by registry policy, so this implementation uses standard Angular UI with reusable styling instead.

## Features Implemented

- **Student list page** (`/students`) with search/filter and student detail navigation.
- **Student detail page** (`/students/:id`) using route parameters.
- **Course list page** (`/courses`) with search/filter, currency formatting, and low-seat highlighting.
- **Enrollment page** (`/enroll`) guarded by an auth route guard.
- **Authentication toggle** in navbar to simulate page protection.
- **Services + DI**:
  - `StudentService` loads students with `HttpClient`.
  - `CourseService` loads courses with `HttpClient`.
  - `EnrollmentService` manages enrollment state via `BehaviorSubject`.
- **Forms + validation**:
  - Reactive form for student creation.
  - Template-driven form for course creation.
- **Custom pipe** for filtering by name/title/department.
- **Custom directive** for highlighting courses with limited seats.
- **HTTP interceptor** for centralized HTTP error logging.

## Project Structure

```text
src/app
├── app.config.ts
├── app.routes.ts
├── guards/
├── directives/
├── interceptors/
├── models/
├── pipes/
├── services/
├── student-list/
├── student-detail/
├── course-list/
├── enroll-student/
└── navbar/

public/mock-data
├── students.json
└── courses.json
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run start -- --host 0.0.0.0 --port 4200
```

3. Open:

```text
http://localhost:4200
```

## Build

```bash
npm run build
```

## Architecture Overview

- **Routing layer**: `app.routes.ts` defines navigation and route guard protection.
- **Data layer**: services fetch static JSON and expose observables for components.
- **Presentation layer**: standalone components handle view rendering + user interactions.
- **Domain models**: TypeScript classes (`StudentModel`, `CourseModel`, `EnrollmentModel`) enforce typed data handling.
- **Cross-cutting concerns**: custom directive, custom pipe, and interceptor reduce duplication.
