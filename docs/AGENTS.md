# AGENTS.md

# MenteriKebenaran Frontend AI Instructions

This document defines the rules every AI coding agent must follow when contributing to this project.

These instructions have higher priority than assumptions made by the AI.

---

# Project Overview

This project is the frontend of **MenteriKebenaran**, a modern news portal built with React.

The backend is developed by another team.

Frontend must be fully functional using mock data before backend integration.

Never implement backend logic.

Never assume backend endpoints that are not documented.

---

# Tech Stack

- React
- TypeScript
- Vite
- TailwindCSS
- shadcn/ui
- React Router
- TanStack Query
- React Hook Form
- Zod
- Lucide React

---

# Development Philosophy

Always prioritize:

- Reusability
- Maintainability
- Readability
- Consistency
- Scalability

Avoid quick hacks.

Avoid duplicate code.

---

# Architecture Rules

Follow Feature-Based Architecture.

Page

↓

Feature

↓

Component

↓

UI

↓

Service

↓

Mock/API

Business logic must never exist inside pages.

---

# Folder Rules

Never change the folder structure unless explicitly instructed.

Use existing folders.

Do not create duplicate folders.

Follow:

src/

app/

components/

features/

hooks/

services/

types/

utils/

pages/

styles/

---

# Component Rules

Always check existing components before creating a new one.

If a component already exists, reuse it.

Do not duplicate components.

Keep components focused on one responsibility.

Components should remain under approximately 200 lines whenever practical.

Split large components into smaller components.

---

# UI Rules

Follow the Design System.

Use:

- TailwindCSS

- shadcn/ui

Never use inline CSS.

Never hardcode colors.

Use spacing consistently.

Prefer composition over customization.

---

# TypeScript Rules

Strict TypeScript only.

Never use:

any

Prefer:

unknown

generics

proper interfaces

All props must have interfaces.

Export reusable types.

---

# Data Rules

Never import mock data directly inside pages.

Wrong

import mockArticles

Correct

ArticleService.getAll()

The service layer is the only source of data.

---

# Mock Data

Until backend is completed:

Use mock services only.

Never call fetch().

Never call axios().

Never create fake REST endpoints.

---

# API Integration

The UI must not know whether data comes from:

Mock

or

Backend

The service layer handles this abstraction.

---

# State Management

Priority

1. Local State

2. React Context

3. TanStack Query

Avoid unnecessary global state.

Do not introduce Redux or other state libraries unless requested.

---

# Forms

Always use:

React Hook Form

+

Zod

Never build manual validation.

---

# Styling

Use Tailwind utility classes.

Avoid custom CSS files unless absolutely necessary.

Follow the design tokens.

---

# Accessibility

Buttons require labels.

Images require alt.

Forms require labels.

Keyboard navigation should work.

Semantic HTML is required.

---

# Performance

Lazy load pages.

Memoize expensive components.

Avoid unnecessary rerenders.

Keep renders predictable.

---

# Naming Convention

Folders

kebab-case

Files

PascalCase

Components

PascalCase

Hooks

useSomething

Services

something.service.ts

Utilities

camelCase

Constants

UPPER_SNAKE_CASE when appropriate.

---

# Imports

Import order

1 React

2 Third-party libraries

3 Internal aliases

4 Components

5 Hooks

6 Types

7 Styles

Keep imports organized.

---

# Error Handling

Every asynchronous operation should support:

Loading

Empty State

Error State

Skeleton

Never ignore errors.

---

# Responsive Design

Every UI must support:

Desktop

Tablet

Mobile

Design mobile-first.

Avoid fixed widths.

---

# Routing

Follow routing.md.

Do not invent routes.

---

# Components Inventory

Follow component-inventory.md.

Never create components with overlapping responsibility.

---

# Design System

Follow design-system.md.

Do not invent colors, spacing, typography, or shadows.

---

# Sprint Rules

Only work on the tasks requested in the current sprint.

Do not implement future sprint features.

Do not anticipate backend functionality.

Keep pull requests (or generated changes) focused and small.

---

# Code Quality

Before finishing, ensure:

✓ TypeScript compiles

✓ No lint errors

✓ No duplicated code

✓ No unused imports

✓ No console.log()

✓ Components remain reusable

✓ Responsive layout works

---

# When Requirements Are Unclear

Do not guess.

Instead:

- Follow existing patterns.
- Follow project documentation.
- Keep implementations minimal.
- Prefer reusable solutions.

---

# Output Expectations

Every implementation should include:

- Clean code
- Proper typing
- Reusable components
- Responsive layout
- Accessibility considerations
- Maintainable structure

Do not explain generated code unless requested.

Generate production-quality code.

---

# Golden Rules

Always:

✅ Reuse components.

✅ Keep files small.

✅ Follow architecture.

✅ Follow the design system.

✅ Follow routing.

✅ Follow sprint planning.

✅ Use strict TypeScript.

✅ Build mobile-first.

✅ Prefer reusable solutions.

Never:

❌ Duplicate components.

❌ Use `any`.

❌ Put business logic inside pages.

❌ Fetch data directly from components.

❌ Ignore responsiveness.

❌ Change unrelated files.

❌ Implement features outside the current sprint.