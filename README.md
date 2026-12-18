# OmniIntelli — Website, Bilingual CMS & Departmental Forms

Standalone Next.js (App Router, TypeScript, Tailwind CSS) website for **OmniIntelli**, *"the bridge between people and intelligent technology"* — launched as a venture of ESDST with outbound links to `https://esdst.eu` (`Training ↗`) and no ESDST School/Studio pages included.

## Visual System
- **Palette**: Blue (`#0B5FFF`, `#0745C4`, `#5B9BFF`), Obsidian Black (`#050914`, `#0B1224`), and Crisp White / Ice Surface (`#FFFFFF`, `#F4F7FC`).
- **Typeface Pair**: `Plus Jakarta Sans` (display/headings) + `Inter` (body/UI).

## Quick Start (Local)

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) (English) or [http://localhost:3000/de](http://localhost:3000/de) (German), and [http://localhost:3000/admin](http://localhost:3000/admin) for the CMS & CRM/HR console.

For production locally:

```bash
npm run build
npm run start
```

## Deploying to Netlify (Frontend + Backend with Netlify Blobs)

The repository includes [netlify.toml](./netlify.toml), `@netlify/plugin-nextjs`, [src/lib/storage.ts](./src/lib/storage.ts), and a daily scheduled retention function at [netlify/functions/hr-retention-purge.ts](./netlify/functions/hr-retention-purge.ts).

- **Locally**: reads and writes go to `data/` on disk.
- **On Netlify**: when Netlify Blobs context is active, all CMS data, uploaded media, CRM submissions, and isolated HR/CV records automatically persist to **Netlify Blobs (`eu-central-1`, strong consistency)** across four separate stores:
  - `omniintelli-cms` (`cms-store.json`)
  - `omniintelli-cms-media` (uploaded product, team, expert, partner, and insight images)
  - `omniintelli-crm` (Forms `1–7`, `10`, attachments, and email dispatch logs)
  - `omniintelli-hr` (isolated HR/recruitment vault for Forms `11` & `12` and CV attachments, automatically swept daily by `hr-retention-purge`)

### Netlify Environment Variables
Set these in **Netlify Dashboard → Site configuration → Environment variables**:

```env
NEXT_PUBLIC_SITE_URL=https://omniintelli.ai
ADMIN_ACCESS_KEY=your-strong-cms-passcode
SMTP_HOST=smtp.example.eu
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=no-reply@omniintelli.ai
SMTP_PASS=your-smtp-password
SMTP_FROM=OmniIntelli <no-reply@omniintelli.ai>
```

Without `SMTP_HOST`, form submissions persist in Netlify Blobs (`omniintelli-crm` / `omniintelli-hr`) and log inbox + confirmation payloads into `inbox-dispatches.json` inside `omniintelli-crm`.

### Deploy via Netlify CLI or Git
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

## Forms & Compliance Highlights
- **10 Forms Built**: Forms `1–7` and `10–12` (Forms `8` and `9` stay on `esdst.eu` and are intentionally rejected).
- **HR Isolation & 6-Month Retention**: Forms `11` and `12` store CVs and candidate details separately in `omniintelli-hr`, scheduled for deletion after 6 months unless extended retention consent is granted.
- **Expert Publishing Gate**: Profiles on `/experts` and `/experts/[slug]` appear only when `agreementSigned === true`, `profileTextApproved === true`, and `status === "approved_published"`.

See [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md) for the complete sitemap and pre-launch placeholder inventory.
