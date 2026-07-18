# TeamFlow

A polished full-stack project management dashboard for modern product teams.

## Features

- Sprint progress, productivity metrics, task states, and recent activity
- Responsive SaaS dashboard built with Next.js and Tailwind CSS
- Laravel JSON API with request validation and feature tests
- Clean monorepo structure and automated GitHub Actions checks

## Stack

Next.js 16, TypeScript, Tailwind CSS 4, Laravel 12, PHP 8.3, PHPUnit.

## Run locally

```bash
cd backend && composer install && cp .env.example .env && php artisan key:generate && php artisan serve
cd frontend && npm install && npm run dev
```

API endpoints: `GET /api/dashboard`, `POST /api/tasks`.
