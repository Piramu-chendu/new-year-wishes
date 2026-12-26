# New Year 2027 Client Wishes Portal

A private, minimal New Year greeting portal for existing clients. Each client will sign in with unique credentials to view a personalized greeting and CEO video message.

> **Current Status:** Phase 1 complete — Project initialization (Next.js App Router, TypeScript, Tailwind CSS, ESLint, Git). No database or authentication credentials are required to run the app during frontend development phases (Phases 1–3).

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Linting:** ESLint (`eslint-config-next`)
- **Planned (later phases):** PostgreSQL, Drizzle ORM, JWT HTTP-only cookies, `bcryptjs`, native HTML5 video player

## Local Development (Windows PowerShell)

Use `npm.cmd` / `npx.cmd` if PowerShell execution policy blocks `npm.ps1`.

```powershell
# Install dependencies
npm.cmd install

# Start development server
npm.cmd run dev

# Run ESLint
npm.cmd run lint

# Run TypeScript type check
npx.cmd tsc --noEmit

# Build for production
npm.cmd run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Copy `.env.example` to `.env.local` once Phase 4 (PostgreSQL & authentication) begins. Never commit `.env.local`, secrets, or private video assets (`private-assets/`).

## Implementation Phases

1. **Phase 1:** Project initialization *(complete)*
2. **Phase 2:** Login page frontend
3. **Phase 3:** Greeting page and video player frontend
4. **Phase 4:** PostgreSQL and authentication
5. **Phase 5:** Client management and engagement tracking
6. **Phase 6:** Final branding and video integration
7. **Phase 7:** Testing and deployment
