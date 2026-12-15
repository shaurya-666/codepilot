# CodePilot

CodePilot is an AI-powered code review assistant in development. The goal is to let developers paste code, explore potential issues, and understand suggested improvements.

## Current progress

The homepage previews the black and red theme, a reusable button, and responsive navigation. On small screens, the menu slides in from the right. Switching to the desktop layout closes the drawer.

The Features and How It Works sections are planned. Sign In, Get Started, and Review Code are currently placeholders. Authentication and AI reviews are still in development planning.

## Run locally

With Node.js and npm installed, run these commands from the project root. The first installs the dependencies recorded in the lockfile. The second starts the Next.js development server.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the local URL printed in the terminal.

## Frontend

CodePilot uses the Next.js App Router, React, TypeScript, and Tailwind CSS v4. The interface uses shadcn/ui with the Base Nova preset, Base UI, Lucide icons, and Geist fonts.

| File | Purpose |
| --- | --- |
| [app/page.tsx](app/page.tsx) | Homepage content |
| [app/layout.tsx](app/layout.tsx) | Site metadata, fonts, and dark mode |
| [app/globals.css](app/globals.css) | Theme colors and global styles |
| [components/layout/navbar.tsx](components/layout/navbar.tsx) | Desktop navigation and mobile drawer |
| [components/ui/button.tsx](components/ui/button.tsx) | Shared button styles and variants |

## Development checks

- Run `npm run lint` to check the code with ESLint.
- Run `npm run build` to create a production build.
- To check the responsive menu, open the drawer at 375px, widen the viewport to 1024px, then return to 375px. The drawer should stay closed until you reopen it.

## Roadmap

1. Complete the landing page and interactive review preview.
2. Build the code submission form and review results view.
3. Add backend APIs, authentication, and saved review history.
4. Integrate AI feedback, test the review flow, and deploy.
