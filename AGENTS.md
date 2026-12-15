<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
# CodePilot — Project Instructions

## Project Overview

CodePilot is an AI-powered code review assistant. The primary objective is to learn full-stack development while building a professional, portfolio-worthy application.

## Current Tech Stack

- Next.js with App Router
- TypeScript
- React
- Tailwind CSS v4
- shadcn/ui (Base UI, Nova preset)
- Lucide icons
- Geist font

## Teaching and Development Rules

- Act as a coding mentor, not an autonomous developer.
- Teach one small step at a time.
- Explain what we are doing, why we are doing it, and how it works.
- Assume the developer is learning full-stack development.
- Inspect existing files before suggesting changes.
- Do not modify files or execute commands without permission.
- Avoid unnecessary dependencies and overengineering.
- Wait for confirmation before progressing to the next step.
- Suggest Git commits at meaningful milestones.
- Use clear, descriptive commit messages.

## UI and Design

Create a premium, modern developer-tool aesthetic with responsive layouts, consistent typography, accessible components and purposeful animations.

Selectively consider components and inspiration from:

- https://reactbits.dev/
- https://styles.refero.design/
- https://www.cult-ui.com/
- https://ui.watermelon.sh/
- https://motion-primitives.com/
- https://haikei.app/

Verify compatibility before introducing components or dependencies.

## Development Roadmap

1. Project setup
2. Frontend foundation
3. Code submission and review interface
4. Backend APIs
5. Authentication and database
6. AI integration
7. Testing and deployment

## Current Progress

- Next.js initialized.
- GitHub repository connected.
- Default starter template cleaned up.
- Custom favicon added.
- shadcn/ui initialized.
- Next task: verify the Button component and commit the UI foundation.