# CodePilot

CodePilot is an AI-powered code review assistant in development. The goal is to let developers paste code, explore potential issues, and understand suggested improvements.

## Current progress

The homepage pairs cursor-responsive [Light Rays](components/backgrounds/LightRays.tsx) with a faint grid and slow-moving [Particles](components/backgrounds/Particles.tsx) from React Bits. A denser particle layer spans the demo and Features sections. The hero badge, headline, description, and buttons appear in sequence. Visitors who prefer reduced motion see the content immediately.

On small screens, the buttons stack vertically and the navigation opens in a right-side drawer. Switching to the desktop layout closes the drawer.

The [code review preview](components/landing/code-preview.tsx) displays a Python shopping cart calculator in `cart.py` with line numbers and server-side syntax highlighting from Shiki’s GitHub Dark theme. The review panel sits beside the code on desktop and stacks below it on mobile.

Select **Review Code** to start a [three-second simulation](components/landing/review-demo.tsx). A red line scans the editor unless you prefer reduced motion. The demo highlights line 7, where a large discount can make the total negative. Select **Apply Fix** to see how `max(0, total - discount)` prevents that. **Replay Demo** restores the original code and starts another review. No code is sent to an AI service.

Select **View Demo** in the hero to jump to the interactive preview. The [Features section](components/landing/features.tsx) presents six planned capabilities in a responsive bento grid. The [cards](components/ui/tilt-card.tsx) tilt on hover. The sample quality score and performance graph animate once when each graphic is at least halfway in view. These effects respect reduced-motion preferences.

The grid also includes a Python bug example, a security illustration, a before-and-after code diff, and colored language badges from Simple Icons.

The **How It Works** section explains the planned review workflow in three steps. On wider screens, a red line connects the steps as they come into view. On smaller screens, the steps stack vertically. The timeline respects reduced-motion preferences.

The [Get Started banner](components/landing/cta.tsx) follows How It Works and uses the same button and arrow animation as the hero. Sign In and Get Started are placeholders.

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
| [components/landing/hero.tsx](components/landing/hero.tsx) | Landing page headline and description |
| [components/landing/how-it-works.tsx](components/landing/how-it-works.tsx) | Responsive three-step review timeline |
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
