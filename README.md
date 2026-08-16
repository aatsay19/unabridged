# Unabridged

A minimal, working starting point for your personal career/life portfolio site.
Built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Where to put your real content

- `data/experience.ts` — your full, unabridged work history. Copy roles from
  LinkedIn (or your LinkedIn data export: Settings → Get a copy of your data)
  and paste each role in, one bullet at a time. Tag each bullet with skills
  or themes — those tags power the filtering on the Bullet Bank page.
- `data/projects.ts` — your personal/side projects.
- `types/resume.ts` — the shape of that data, if you want to extend it
  (e.g. add impact metrics, links, etc).

## Pages

- `/` — home
- `/experience` — full chronological work history
- `/resume-bank` — every bullet, filterable by tag (the seed of a future
  tailored-resume tool)
- `/projects` — personal projects
- `/about` — about you

## Deploying

The easiest path is [Vercel](https://vercel.com): push this to a GitHub repo,
import it in Vercel, and it deploys automatically on every push to `main`.

## Renaming

Already set to "Unabridged." If you want to change it again later, update it in:
- `app/layout.tsx` (metadata title)
- `components/Nav.tsx` (logo text)
- `package.json` (name field)
