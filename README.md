# AFTER//BUILD

Experimental brutalist editorial design developer portfolio.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (client-only)
- **Content**: MDX (GitHub-hosted)
- **Deployment**: Vercel

## Design Philosophy

- Obsidian background (#0B0B0A)
- Off-white foreground (#F1EFE9)
- Signal orange accent (#FF5A1F)
- Space Grotesk display typography
- Inter body typography
- JetBrains Mono technical labels

## Project Structure

```
app/                    # Next.js App Router
├── page.tsx            # Home page
├── layout.tsx          # Root layout with fonts, cursor
├── about/page.tsx      # About section
├── contact/page.tsx    # Contact form (client)
├── timeline/page.tsx   # Development timeline
├── laboratory/page.tsx # Experimental work (client)
├── projects/
│   ├── page.tsx        # Project listing
│   └── [slug]/page.tsx # Dynamic project pages
├── api/projects/route.ts # API for project data
└── not-found.tsx       # 404 page

components/
├── home/               # Home section components
├── projects/           # Project components
├── cursor/             # Custom cursor
├── animations/         # Animation utilities
└── ui/                 # Future: reusable UI

lib/
├── mdx.tsx             # MDX filesystem utilities
├── types.ts            # TypeScript types
└── metadata.ts         # SEO metadata config

projects/               # GitHub-hosted MDX content
└── *.mdx               # Project entries

public/
├── og-image.svg        # Social preview image
└── favicon.ico

styles/
├── globals.css         # Global Tailwind styles
├── animations.css      # CSS keyframes
└── index.css           # Additional utilities
```

## Adding Projects

Projects are stored as MDX files in the `projects/` directory:

```bash
cp projects/.template.mdx projects/my-new-project.mdx
# Edit the file
```

Each project file should have frontmatter:

```yaml
---
title: "Project Title"
description: "Brief description"
tech: ["Next.js", "TypeScript"]
period: "Q4 2024"
status: "published" # or "draft"
featured: true
image: "/projects/title/cover.png"
demo: "https://example.com"
github: "https://github.com/username/repo"
date: "2024-11-15"
---

Your Markdown content here...
```

Push to GitHub → Vercel auto-deploys.

## Development

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Start production server
```

## Key Features

- Custom desktop cursor with reduced-motion support
- Kinetic typography
- Scroll-triggered reveals
- Interactive project previews
- Ambient background motion
- Mobile-first responsive design
- Accessibility and keyboard navigation
- Reduced-motion support
- SEO and social metadata
- Optimized images

## GitHub Integration

This project uses GitHub as a CMS. When you update project files and push to GitHub, Vercel will automatically rebuild and deploy.