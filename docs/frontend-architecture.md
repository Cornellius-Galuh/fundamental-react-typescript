# Frontend Architecture

## Overview

Frontend MenteriKebenaran menggunakan **Feature-Based Architecture** yang dipadukan dengan **Component-Driven Development**.

Tujuan utama arsitektur ini adalah:

- Mudah dikembangkan
- Mudah dipelihara
- Mudah diuji
- Reusable
- Siap diintegrasikan dengan backend
- Mendukung pengembangan paralel dalam tim

---

# Architecture Principles

Frontend mengikuti prinsip berikut.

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

Mock Data / API

Business logic tidak boleh berada di dalam page.

Page hanya bertugas menyusun layout dan memanggil feature.

---

# Folder Structure

```
src/

├── app/
│   ├── router/
│   ├── providers/
│   └── layouts/
│
├── assets/
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── common/
│   └── shared/
│
├── features/
│   ├── article/
│   ├── auth/
│   ├── category/
│   ├── comment/
│   ├── discussion/
│   ├── bookmark/
│   ├── notification/
│   ├── profile/
│   ├── author/
│   └── admin/
│
├── hooks/
│
├── services/
│   ├── api/
│   └── mock/
│
├── constants/
│
├── types/
│
├── utils/
│
├── pages/
│
├── styles/
│
└── main.tsx
```

---

# Folder Responsibility

## app/

Global application configuration.

Contains

- Router
- Providers
- Global Layout
- Theme

Never place business logic here.

---

## assets/

Static assets.

Examples

- Images
- Logos
- Fonts
- Icons

---

## components/

Reusable components.

Must NOT contain business logic.

Examples

Button

Card

Navbar

Footer

Modal

Avatar

---

## features/

Contains feature-specific logic.

Each feature owns:

- Components
- Hooks
- Services
- Types

Example

```
features/

article/

components/

hooks/

services/

types/
```

---

## hooks/

Global reusable hooks.

Example

useDebounce

useLocalStorage

useMediaQuery

Do not place feature-specific hooks here.

---

## services/

Application data layer.

Contains

API Service

Mock Service

Future integration happens here.

Never call fetch() directly inside components.

---

## constants/

Application constants.

Examples

Roles

Categories

Routes

Theme

---

## types/

Global shared types.

Feature-specific types should stay inside feature folder.

---

## utils/

Pure utility functions.

Must not contain React code.

Examples

formatDate()

slugify()

truncateText()

calculateReadingTime()

---

## pages/

Only page composition.

Pages should be very small.

Example

```
HomePage

↓

HeroSection

↓

LatestSection

↓

Footer
```

No business logic.

---

# Dependency Rules

Allowed

```
Page

↓

Feature

↓

Component

↓

UI
```

Not Allowed

UI

↓

Feature

Component

↓

Page

Services

↓

Pages

Always follow one-way dependency.

---

# Feature Structure

Example

```
features/

article/

components/

ArticleCard.tsx

HeroArticle.tsx

hooks/

useArticles.ts

services/

article.service.ts

types/

article.ts

index.ts
```

Every feature should be independent.

---

# Component Categories

## UI Components

Reusable.

No business logic.

Examples

Button

Badge

Card

Input

Avatar

---

## Shared Components

Reusable across features.

Examples

Navbar

Footer

Pagination

SearchBar

---

## Feature Components

Specific to one feature.

Examples

ArticleGrid

CommentList

DiscussionCard

BookmarkPanel

---

# Data Flow

Frontend always consumes data through services.

```
Page

↓

Feature

↓

Service

↓

Mock

↓

Later

↓

REST API
```

Never import mock data directly.

Correct

```
ArticleService.getAll()
```

Wrong

```
import mockArticles
```

---

# State Management

Use local state whenever possible.

Priority

1. Local State

2. Context (if needed)

3. TanStack Query (server state)

Avoid unnecessary global state.

---

# API Strategy

Current

```
Mock Data

↓

Service Layer

↓

UI
```

Future

```
REST API

↓

Service Layer

↓

UI
```

UI must not know where data comes from.

---

# Naming Convention

Folders

kebab-case

Example

```
article-card
```

Files

PascalCase

```
ArticleCard.tsx
```

Hooks

```
useArticles.ts
```

Utilities

```
formatDate.ts
```

Services

```
article.service.ts
```

Types

```
article.types.ts
```

---

# Component Guidelines

Every component should:

- Have a single responsibility
- Receive data through props
- Be reusable
- Avoid duplicated logic
- Be strongly typed

---

# Styling Rules

Use TailwindCSS only.

Avoid inline style.

Use shadcn/ui as base components.

Custom styling should follow design system.

---

# Forms

Use

React Hook Form

+

Zod

Validation should never be handwritten.

---

# Error Handling

Every page should support

Loading

Empty State

Error State

Skeleton

---

# Accessibility

All buttons must have labels.

All images require alt text.

Use semantic HTML.

Keyboard navigation should work.

Maintain sufficient color contrast.

---

# Performance

Use lazy loading for pages.

Memoize expensive components.

Optimize image rendering.

Avoid unnecessary re-render.

Keep components small.

---

# Responsive Strategy

Support

Desktop

Tablet

Mobile

Use Tailwind responsive utilities.

Avoid fixed widths.

---

# Import Order

1. React

2. Third Party Libraries

3. Internal Alias

4. Components

5. Hooks

6. Types

7. Styles

Example

```tsx
import { useState } from "react";

import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { ArticleCard } from "@/features/article";

import type { Article } from "@/types/article";
```

---

# Golden Rules

✔ Keep components small.

✔ Keep pages clean.

✔ Reuse everything.

✔ No duplicated UI.

✔ No duplicated business logic.

✔ Services are the only data source.

✔ Strict TypeScript.

✔ Build mobile-first.

✔ Prefer composition over duplication.

✔ Think reusable before writing code.