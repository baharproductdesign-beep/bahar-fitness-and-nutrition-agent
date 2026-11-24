# Bahar Fitness & Nutrition Agent

A responsive Next.js app for workout guidance, meal planning, and logging food, exercise and readiness.

## Development

Node.js 22.13 or newer is required. Use npm consistently with the committed package-lock.json:

```bash
npm ci
npm run dev
npm run lint
npm run build
```

Open http://localhost:3000. Use npm run start to serve a production build.

## Vercel

Production URL: https://bahar-fitness-and-nutrition-agent.vercel.app/

The GitHub main branch has a successful Vercel deployment status. In the Vercel project settings, verify the production branch is main, framework preset is Next.js, root directory is the repository root, and Node.js version satisfies package.json. Build command: npm run build. If using npm, use npm ci as the install command; do not mix npm and pnpm lockfiles when changing dependencies.

## Data and privacy

The tracker stores food, exercise and readiness entries in browser localStorage on the current origin and browser profile. Entries are not synced across devices or backed up by GitHub/Vercel. Clearing site data can erase them. The repository contains an optional OpenAI Sites authentication helper, not a configured Vercel authentication system; do not trust client-supplied identity headers on Vercel. Do not commit personal logs, credentials, or environment files. Meal plans are illustrative, not dynamically generated or individualized medical advice.

The legacy Vite/Cloudflare and Drizzle scaffolding is not required for the current Next.js tracker; retain it until its other hosting uses have been verified.
