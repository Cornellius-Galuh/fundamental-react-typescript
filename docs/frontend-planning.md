# Frontend Planning

## Overview

Frontend MenteriKebenaran merupakan portal berita modern yang dibangun menggunakan React, TypeScript, TailwindCSS, dan shadcn/ui.

Frontend dikembangkan terlebih dahulu menggunakan mock data. Seluruh business logic harus dipisahkan dari tampilan agar proses integrasi backend dapat dilakukan tanpa perubahan besar pada UI.

---

# Objectives

- Modern News Portal
- Responsive
- Reusable Component
- Feature-based Architecture
- Easy Backend Integration
- Production-ready UI

---

# Design Reference

Primary Reference

- Horizon News

Design Characteristics

- Clean
- Modern
- Spacious
- Card-based
- Minimal Animation
- Focus on Readability

---

# Development Principles

## Component First

Build reusable components before pages.

Example

Button

↓

ArticleCard

↓

ArticleGrid

↓

Homepage

---

## Mock First

All pages must consume data through services.

Never import mock data directly inside pages.

Good

ArticleService.getAll()

Bad

import mockArticles

---

## Responsive First

Desktop

Tablet

Mobile

must always be supported.

---

## Reusable UI

Every component should be reusable.

Avoid duplicated code.

---

## Feature Based Structure

Organize code by feature.

Example

features/article

features/auth

features/comment

features/profile

---

# Development Phases

Phase 1

Project Foundation

↓

Phase 2

Reusable Components

↓

Phase 3

Public Pages

↓

Phase 4

User Features

↓

Phase 5

Dashboard

↓

Phase 6

Backend Integration

---

# Final Goal

A complete frontend that can switch from mock data to backend API without changing page components.