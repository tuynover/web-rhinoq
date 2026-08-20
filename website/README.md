# RhinoQ Website

Marketing website and documentation portal for RhinoQ, designed as a static-first Next.js application.

## Product areas

- `/`: product landing page and conversion sections
- `/docs`: MDX documentation and guides
- `/api-reference`: API and schema reference
- `/examples`: runnable-looking examples and integration recipes
- `/playground`: future interactive product walkthroughs

## Planned stack

- TypeScript
- Next.js App Router
- Tailwind CSS
- MDX content
- Shiki code highlighting
- Orama or FlexSearch for local search, with Algolia as an upgrade path
- Vercel, Cloudflare Pages, or GitHub Pages for deployment

## Directory map

| Directory | Responsibility |
| --- | --- |
| `app/` | Route segments, layouts, metadata, and framework entry points |
| `components/` | Reusable UI, marketing, docs, API, and interactive components |
| `content/` | Source MDX files grouped by documentation domain |
| `lib/` | Content loading, navigation, search, examples, SEO, and shared utilities |
| `types/` | Shared TypeScript contracts |
| `public/` | Brand assets, images, screenshots, icons, fonts, and social previews |
| `styles/` | Design tokens and global styling extensions |

## Current status

This commit contains the initial project structure and content placeholders only. UI, data loading, search indexing, code examples, and deployment configuration will be implemented in later steps.

## Suggested implementation order

1. Install and lock the Next.js, MDX, Tailwind, Shiki, and search dependencies.
2. Implement the root layout, design tokens, and shared navigation.
3. Build the marketing homepage and responsive shell.
4. Add the MDX pipeline and docs navigation.
5. Add syntax highlighting, search, API reference components, and interactive examples.
6. Verify static export/deployment behavior and accessibility.
