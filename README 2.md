# Personal Blog Platform

A modern, performant personal website and blog built with Astro, React, TypeScript, and Tailwind CSS.

[![CI](https://github.com/yourusername/blog/actions/workflows/ci.yml/badge.svg)](https://github.com/yourusername/blog/actions/workflows/ci.yml)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/blog)

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Astro](https://astro.build) | Core framework |
| [React](https://react.dev) | Interactive islands |
| [TypeScript](https://typescriptlang.org) | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | Styling |
| [MDX](https://mdxjs.com) | Blog post content |
| [Vercel](https://vercel.com) | Deployment |

## Local Setup

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/blog.git
cd blog

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Development Workflow

```bash
npm run dev          # Start dev server (http://localhost:4321)
npm run build        # Build for production
npm run preview      # Preview production build
npm run typecheck    # TypeScript type checking
npm run lint         # ESLint
npm run format       # Prettier formatting
```

## Content Creation

### Creating a New Blog Post

1. Create a new `.mdx` file in `src/content/blog/`:

```bash
touch src/content/blog/my-new-post.mdx
```

2. Add frontmatter:

```mdx
---
title: 'My New Post'
description: 'A brief description for SEO and post cards.'
pubDate: '2024-08-01'
tags: ['tag1', 'tag2']
draft: false
---

Your content here...
```

3. The post will be available at `/blog/my-new-post`.

### Frontmatter Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | ✅ | Post title |
| `description` | string | ✅ | SEO description |
| `pubDate` | date | ✅ | Publication date |
| `updatedDate` | date | ❌ | Last updated date |
| `tags` | string[] | ❌ | Topic tags |
| `draft` | boolean | ❌ | Hide from production (default: false) |
| `heroImage` | string | ❌ | Hero image URL or path |
| `author` | string | ❌ | Author name |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Vercel auto-detects Astro — click Deploy

### Manual Build

```bash
npm run build
# Static files are in ./dist/
```

## Folder Structure

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml          # GitHub Actions CI pipeline
├── .husky/
│   └── pre-commit          # Git hooks
├── public/                 # Static assets
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.astro    # Sticky navigation with dark mode
│   │   ├── Footer.astro    # Site footer with social links
│   │   └── ThemeToggle.tsx # React dark mode toggle island
│   ├── content/
│   │   ├── config.ts       # Zod content collection schema
│   │   └── blog/           # MDX blog posts
│   ├── layouts/
│   │   ├── BaseLayout.astro  # SEO, OG tags, analytics
│   │   └── BlogLayout.astro  # Post metadata, reading time
│   ├── pages/
│   │   ├── index.astro     # Home page
│   │   ├── about.astro     # About page
│   │   ├── rss.xml.ts      # RSS feed
│   │   └── blog/
│   │       ├── index.astro     # Blog index
│   │       └── [slug].astro    # Dynamic post pages
│   ├── styles/
│   │   └── global.css      # Tailwind + custom styles
│   └── utils/
│       └── reading-time.ts  # Reading time + date utilities
├── astro.config.mjs         # Astro configuration
├── tailwind.config.mjs      # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── .eslintrc.cjs            # ESLint configuration
├── .prettierrc              # Prettier configuration
└── .editorconfig            # Editor configuration
```

## License

MIT
