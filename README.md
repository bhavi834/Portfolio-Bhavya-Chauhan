# Bhavya Chauhan | Portfolio

An accessible, responsive Next.js App Router portfolio with TypeScript, dark, light and system themes, local technology assets and a server-side Resend contact endpoint. The existing project used plain CSS, not Tailwind; that setup is retained.

## Run locally

Use Node.js 22 LTS and npm. On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Copy `.env.example` to `.env.local` to configure email. Do not commit `.env.local` or any private resume.

## Email and Vercel setup

1. Create a Resend API key with sending permission. Add and verify a domain you control in Resend using its required DNS records.
2. Set `RESEND_API_KEY` in Vercel project environment variables. It is server-only; never use a `NEXT_PUBLIC_` prefix.
3. Set `RESEND_FROM_EMAIL` to a verified sender, such as `Bhavya Portfolio <hello@your-domain.com>`. Without a domain, Resend's test sender `onboarding@resend.dev` can deliver only to the Resend account owner's own address, so it works here if the account is registered to the recipient address below.
4. Set `SITE_URL` to your final HTTPS origin without a trailing slash. For local development, use `http://localhost:3000`. The metadata also supports Vercel's production URL when `SITE_URL` is unset.
5. Import this project into Vercel with the Next.js preset and Node.js 22. Build command: `npm run build`. Leave the output directory at the preset default.
6. Redeploy after setting or changing environment variables. The static page's email-setup status is calculated at build time.
7. Submit one real enquiry after deployment, confirm it in Resend's delivery logs and check the destination inbox. Automated tests mock Resend; they do not establish real inbox delivery.

Enquiries always go to `bhavyachauhan3112@gmail.com`. The visitor's validated address is only used as Reply-To. Email content is plain text. Missing configuration produces a clear setup notice and HTTP 503; provider failure never returns success. Success requires Resend to return a message ID (provider acceptance, not a guarantee of inbox placement).

The endpoint validates field types, lengths and email format; checks browser origins; limits the actual body to 16 KiB; uses a honeypot and minimum form completion time; and limits attempts to five per ten minutes per trusted Vercel client IP. IPs are hashed and retained only in instance memory. This basic limit resets on cold starts and is not shared between serverless instances. For stronger production abuse protection, add a Vercel Firewall rate-limit rule for `POST /api/contact`. No database is needed.

Resend documentation: https://resend.com/docs/dashboard/domains/introduction and https://resend.com/docs/api-reference/emails/send-email

## GitHub activity

The activity section reads the public contribution calendar, repository list and recent events for `bhavi834` from GitHub on the server, without a token, and refreshes once a day. If GitHub is unreachable it says so instead of showing numbers. Streaks are worked out in `app/lib/streaks.ts` from the calendar.

Only repositories named in `app/lib/github.ts` are listed or mentioned in recent activity, so forks, course copies and employer work never appear by accident. Add a line there to show a new one, with a description taken from its README.

## Content and assets

- `app/data.ts`: highlights, About story, projects, research, experience, skills, hackathons, awards, leadership and education.
- `app/content/photos.ts`: the photo journey.
- `app/page.tsx`: home page order. `app/projects/[id]`: one shareable case study per project.
- `app/globals.css`: design tokens, both themes, responsive layout and motion.
- `docs/SOURCES.md`: where each fact comes from. `public/logos/SOURCES.md`: image and logo sources.
- `public/Bhavya-Chauhan-Resume.pdf`: the public resume, without the phone number or private links.
- `scripts/create-public-resume.py "path/to/private-resume.pdf"`: rebuild it (needs `pip install pymupdf pymupdf-fonts`). Keep the private original outside this repository.

## Adding things later

**A photograph.** Only add pictures you are allowed to publish, and ask anyone recognisable in them.

```sh
pip install pillow
python scripts/add-photo.py "C:/path/to/photo.jpg" hpe-final-2026
```

Paste the printed entry into the `photos` list in `app/content/photos.ts`, fill in the title, caption, category, date, event and alt text, and change `permission` to `'approved'`. The section appears once one photo is approved. `featured: true` makes a photo large; `related` links it to a project or section.

**A project.** Add its id to the `Project` type in `app/data.ts`, then add an entry to `projects`. The home page, case study page, sitemap and command palette pick it up. Give it a `.tone-<id>` colour in `app/globals.css`, and add its demonstration to `app/components/project-demo.tsx`.

**Research.** Add an entry to `research` in `app/data.ts`, with `tags`, `method`, `timeline` and `citation`.

**A hackathon or award.** Add placings to `hackathons` and other awards to `achievements`. For a certificate preview, export each page as WebP into `public/certificates`, blank out roll numbers, signatures and other personal details, and add it to `certificates` in `app/data.ts`.

**Before publishing any achievement,** check that it is on the current resume or confirmed by the owner, and that the recipient is the owner. A certificate found on a computer is not enough.

**Experience.** Add to `experience`, newest first. A new employer logo goes in `public/logos` and `app/components/organization-mark.tsx`.

Fonts are downloaded from Google Fonts at build time by `next/font` and then served by the site. The body font uses `display: optional`, so it never swaps in late and rewraps the first screen. Each word of the large name sits in a box sized in the display font's own units (`.hero h1` in `app/globals.css`); measure again if the name or font changes.

## How sections load

Below the first screen, the larger interactive sections stay as server HTML and hydrate only when they come near the screen or are touched (`app/components/defer.tsx`). Wrap a new interactive section in `<Suspense><Defer section="its-id">`. Change the URL with `jumpTo` in `app/components/jump.ts`, not `history.pushState`: a Next.js router update would empty sections that are still waiting.

## Interactive parts

- Hero lens (`app/components/hero-lens.tsx`) and dated record (`app/components/record.tsx`) work with radio buttons and CSS only. Add a record entry only when its date is printed on a certificate or a published record.
- Each project page has its demonstration at `/projects/<id>#demo`, loaded only when approached (`app/components/project-demo.tsx`).
- The restaurant sandbox follows the rules in `app/lib/restaurant.ts` (tested in `tests/restaurant.test.mjs`). It is not the RESTOVYN product.
- The AlertLens playground runs the small TF-IDF and DBSCAN in `app/lib/correlate.ts` (tested in `tests/correlate.test.mjs`). It is not the production engine.
- All demos (`app/components/demos`) run on invented data. Keep that label, and keep SafeVision to hard hats with Compliant and Unknown results.
- Research pictures (`app/components/research-visual.tsx`) repeat what each published abstract states.

## Developer console

Press the backtick key, choose it in the search palette, use the footer link or add `?view=console` to the address. It runs a fixed set of commands over the same data as the page.

## Releasing

Pushing to `main` deploys to production. Work on a branch first: Vercel builds a preview for it, and previews are marked not to be indexed.

- [ ] `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm audit`
- [ ] Check the preview on a phone and in both themes
- [ ] Read the diff of `public/` for personal information
- [ ] Merge to `main`, then confirm the deployed commit on Vercel and load the live pages

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

The contact tests cover missing setup, malformed and oversized input, cross-origin requests, validation, spam, throttling, provider acceptance and provider failures, and make no real email requests. The content tests check the wording and privacy rules.

If a build fails with `EINVAL ... readlink` inside OneDrive, delete the `.next` folder and build again.

## Security notes

`npm audit` reported 0 vulnerabilities on 1 January 2027. `package.json` overrides PostCSS to `^8.5.23`, and holds the `minimatch` used by the ESLint TypeScript parser at `^11.0.8` or later, because earlier 11.x releases have high-severity advisories. Next.js is on the 15.5 maintenance line. Run `npm audit` again before each deployment.

Responses set `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and a limited `Content-Security-Policy` (framing, base URI, form targets and plugins; it does not restrict scripts).
