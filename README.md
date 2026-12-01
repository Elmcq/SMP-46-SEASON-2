# Project SMP 46 — Season 2 archive & next chapter

Project SMP 46 is a Minecraft community project for students of SMPN 46 Surabaya. This single-page site preserves **Season 2 as a legacy archive** and shares information about the **next chapter**, whose registration window is currently published on the page.

Season 2 itself is not running: its clans, team, rules, and community links are kept as a record. The registration countdown and **Apply Now** button on the page refer to the next project, not to the archived season.

## Tech stack

- React 19
- TypeScript
- Vite
- TanStack Router and React Start
- Tailwind CSS 4
- Radix UI components
- Cloudflare Wrangler configuration

## Requirements

- Node.js 22 or newer
- npm

The repository includes an `.nvmrc` file. With nvm, run:

```bash
nvm use
```

## Development setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The page is a single route with a hero section (video, project status, registration countdown, and apply button), About, archived Clans, Team, Rules, FAQ, a Discord join CTA, a music toggle, and a footer.

## Project data

Content lives in `src/config/` so project information can be changed without editing page layouts:

- `project.ts` — season label and the hero's status message; `showAmbientParticles` enables the decorative background particles. The `status` field is not currently rendered by any component.
- `applications.ts` — registration window (`opensAt`, `closesAt`, `completeAt`), `statusOverride`, and the Google Form URL. `getApplicationStatus()` derives the current state: override → complete → not-open → open → closed. An empty `googleFormUrl` disables **Apply Now** and shows a locked button instead.
- `server.ts` — archived server records, `showLegacyServerList`, and the Discord community link.
- `content.ts` — team members, rules and warning policy, play schedules, FAQs, and feature descriptions.
- `media.ts` — public Cloudinary URLs for the hero video and background music.

Clan cards are currently defined directly in `src/components/sections/ClansSection.tsx`, with their images in `src/assets/`.

> **Changing the registration window:** update `src/config/applications.ts` first. The dates are also written as text in `ApplicationSchedule.tsx`, `JoinCtaSection.tsx`, `FaqSection.tsx` (via `src/config/content.ts`), the `<head>` metadata in `src/routes/__root.tsx`, and the structured data in `src/routes/index.tsx`. Keep those in sync.

## Quality checks

Run formatting, linting, and the production build before submitting changes:

```bash
npm run format
npm run lint
npm run build
```

## Deployment notes

The project includes `wrangler.jsonc` for Cloudflare deployment and uses TanStack React Start's server entry. The live site is `https://smpn46projectminecraft.biz.id/`; that URL is also used for the canonical and Open Graph tags, and `public/og-image.jpg` is the social preview image. The deployment environment should use Node.js 22 or newer and run the same `npm run build` command used by CI.

Before publishing a deployment, verify that:

- community invite links and the archived server information are still appropriate for public display;
- the registration dates and form link in `src/config/applications.ts` match the public text across the page;
- the page clearly distinguishes the **archived Season 2** from the **upcoming project** — do not present the archived season as live, and do not add an automatic "live server" status without an intentional project-status update.

## Media delivery

The hero video and background music are hosted on Cloudinary and configured in `src/config/media.ts`. Large MP4/MP3 files should not be committed to `src/assets/`.

- The hero video loads from Cloudinary (WebM with an MP4 fallback) over the dark navy and cyan gradient, autoplays muted while on screen, and uses `preload="metadata"`.
- Background music uses `preload="none"` and starts only after the visitor presses the music button.
- Update the public Cloudinary delivery URLs in `src/config/media.ts` when media changes.
