# Ali Benrami's Portfolio

Personal portfolio built with Next.js, TypeScript, and Tailwind CSS, focused on backend systems, infrastructure, applied AI, and embedded projects.

Production: https://alibenrami.com

## Development

Use Node.js 22 or 24 and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Project and experience content is maintained in `src/data/projects.ts` and `src/data/resume.ts`. Only add public project links and approved internship information. The existing PDF résumé is an earlier version; replace it with a reviewed copy before treating it as current.

## Verify changes

```bash
npm ci
npm run typecheck
npm run lint
npm test -- --runInBand
npm run build
npm run test:smoke
```

GitHub Actions verifies these checks on pull requests and pushes to main on Node 22 and 24. The production smoke test starts the built app and verifies the main routes, assets, and expected content. Review the Vercel preview on mobile and desktop, check console errors and external links, then merge only after review.

## Deployment

Vercel hosts the site. Feature branches should use preview deployments. Production changes require review and approval before merging to main.
