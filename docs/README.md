# MenteriKebenaran Frontend

## Project Overview

MenteriKebenaran adalah portal berita modern berbasis React yang mengutamakan pengalaman membaca, performa, dan desain yang bersih.

Frontend akan dikembangkan terlebih dahulu menggunakan mock data. Backend akan dikembangkan secara paralel oleh tim lain sehingga seluruh komponen frontend harus independen terhadap API.

Saat backend selesai, proses integrasi hanya mengganti data source tanpa mengubah UI.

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

# Design Reference

Primary Reference:
- Horizon News

Design Goals:

- Clean
- Modern
- Minimal
- Responsive
- Card-based UI
- White space
- Easy reading

---

# Design Principles

Always follow these rules.

## Component Driven

Create reusable components.

Avoid duplicated UI.

Bad

Home.tsx

1000 lines

Good

HeroSection

ArticleCard

CategorySection

ArticleGrid

Footer

Navbar

etc.

---

## Feature Based Architecture

Organize code by feature instead of page.

Example

features/

article/

auth/

comment/

discussion/

bookmark/

notification/

---

## Separation of Responsibility

Page

↓

Feature

↓

Component

↓

UI

---

## Mock First

Never call API directly.

Use mock data until backend is finished.

All pages should consume services instead of importing mock data directly.

Bad

import mockArticles

Good

ArticleService.getAll()

Later

ArticleService.getAll()

↓

REST API

without changing UI.

---

## UI Rules

Spacing should be consistent.

Rounded corners.

Soft shadow.

Subtle hover animation.

No excessive animation.

Readable typography.

---

## Responsive

Desktop

Tablet

Mobile

must be supported.

---

## Naming

PascalCase

Components

camelCase

variables

kebab-case

folders

---

## Code Quality

Small components.

Single responsibility.

Reusable.

No duplicated logic.

Strict TypeScript.

Avoid any.

---

## Accessibility

Buttons must have labels.

Images should have alt.

Keyboard navigation should work.

Use semantic HTML.

---

## Performance

Lazy loading routes.

Code splitting.

Memoize expensive components.

Avoid unnecessary rerenders.

---

# Current Scope

Frontend only.

No backend implementation.

Use mock services.

No authentication logic.

Only UI flow.

---

# Pages

Public

Home

Category

Search

Article Detail

Author

Login

Register

User

Bookmarks

Discussion

Notification

Profile

Author

Dashboard

My Articles

Editor

Analytics

Admin

Dashboard

Users

Articles

Categories

Comments

Reports

Settings

---

# Goal

Build a production-ready frontend that can be connected to backend with minimal changes.