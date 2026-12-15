# Amazing Weddings

A responsive wedding planning website built within the existing Next.js 16.5.1 App Router, React 19.3.1, TypeScript and Tailwind 4 project. No runtime dependencies were added. Shared styles live in `app/globals.css`, shared UI in `components/`, and editable copy in `content/site.ts`.

## Local development

Use Node 22.13+ (22 LTS) or Node 24+ for the existing ESLint 10 dependencies.

```sh
cd amazingweddings
npm install
npm run dev
```

Open http://localhost:3000.

```sh
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Routes

- `/`, `/about`, `/services`, `/contact`, `/blog`
- `/service/tamil-wedding`
- `/service/muslim-wedding`
- `/service/engagement`
- `/service/bespoke-wedding`
- `/service/destination-wedding`
- `/service/luxury-wedding-planners`
- `/blog/a-thoughtful-wedding-planning-checklist`
- `/blog/a-celebration-that-feels-like-you`
- `/blog/planning-a-destination-celebration`
- `/sitemap.xml`, `/robots.txt`

The enquiry form validates client-side and prepares an email draft; it does not send email. See `RECOVERY.md` for archive findings, asset provenance and editorial limitations.

## Verification completed

- `npm run lint` passed.
- `npx tsc --noEmit` passed.
- `npm run build` passed, including static generation of all known pages.
- HTTP checks passed for all 11 requested routes, all three new journal pages, the local logo/photos, sitemap and robots file. Each requested HTML page has one H1 and its own title.
- Interactive browser review was blocked because the browser access host was unavailable; mobile visual layout and form interaction have not been browser-tested in this session.

The supplied `node_modules` was incomplete. It was repaired with `npm install`, and the truncated `@next/swc-darwin-arm64` binary was replaced with a clean copy of the same 16.5.1 package. `package.json` versions and the existing Next.js configuration were retained; `package-lock.json` was generated for reproducibility. The build emits a harmless warning about a parent lockfile outside this Git repository.
