# fixmanit.com

The website of FIXMAN d.o.o.: a bilingual (English / Slovenian) marketing site with a custom blog CMS, admin panel and contact pipeline.

- **Stack:** Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript (strict), Tailwind CSS 4, MongoDB + Mongoose, Zod, React Hook Form, Tiptap, Vercel Blob, MailerSend.
- **No third-party CMS.** Blog, projects, categories, tags, users, messages and site settings are managed in the built-in admin at `/admin`.

## Requirements

- Node.js 22 or newer (the admin script uses `--env-file-if-exists`)
- A MongoDB database (MongoDB Atlas recommended)

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in the values, see below
npm run admin:create          # create the first admin user
npm run dev                   # http://localhost:3000
```

| Script                 | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `npm run dev`          | Development server                                                  |
| `npm run build`        | Production build                                                    |
| `npm run start`        | Serve the production build                                          |
| `npm run lint`         | ESLint                                                              |
| `npm run typecheck`    | Generate route types and run `tsc --noEmit`                         |
| `npm run format`       | Prettier (with Tailwind class sorting)                              |
| `npm run admin:create` | Create an admin user, or reset an existing one                      |
| `npm run blog:import`  | Import Markdown posts from `blog/posts` (dry run without `--apply`) |

## Environment variables

| Variable                     | Required      | Description                                                                                                                         |
| ---------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`       | yes           | Canonical origin without a trailing slash, e.g. `https://fixmanit.com`. Used for canonical URLs, hreflang, the sitemap, OG and RSS. |
| `MONGODB_URI`                | yes           | MongoDB connection string. Server-only.                                                                                             |
| `MONGODB_DB`                 | no            | Database name (default `fixmanit`).                                                                                                 |
| `AUTH_SECRET`                | yes           | At least 32 random characters; signs admin sessions. Generate with `openssl rand -base64 48`. Changing it signs everyone out.       |
| `MAILERSEND_API_KEY`         | for email     | MailerSend API token (Email: full access).                                                                                          |
| `MAILERSEND_FROM_EMAIL`      | for email     | Sender address on a domain verified in MailerSend.                                                                                  |
| `MAILERSEND_FROM_NAME`       | no            | Sender display name.                                                                                                                |
| `CONTACT_NOTIFICATION_EMAIL` | for email     | Inbox that receives contact-form enquiries.                                                                                         |
| `BLOB_READ_WRITE_TOKEN`      | in production | Vercel Blob token for image uploads. Without it, local dev writes to `public/uploads`; production uploads are refused.              |
| `NEXT_PUBLIC_GA_ID`          | no            | GA4 measurement ID (`G-…`). Loaded only after cookie consent.                                                                       |
| `NEXT_PUBLIC_GTM_ID`         | no            | Google Tag Manager container ID (`GTM-…`). Loaded only after cookie consent.                                                        |
| `GOOGLE_SITE_VERIFICATION`   | no            | Google Search Console HTML-tag token. Can also be set in Admin → Settings.                                                          |
| `BING_SITE_VERIFICATION`     | no            | Bing Webmaster Tools token. Can also be set in Admin → Settings.                                                                    |
| `ANTHROPIC_API_KEY`          | for AI drafts | Claude API key. Used by the blog draft cron.                                                                                        |
| `CRON_SECRET`                | for AI drafts | Random secret (`openssl rand -hex 32`). Vercel Cron sends it to `/api/cron/draft-post`.                                             |
| `BLOG_AUTHOR_EMAIL`          | no            | Author of AI drafts. Defaults to the first active admin.                                                                            |
| `BLOG_REVIEW_EMAIL`          | no            | Who is emailed about new drafts. Defaults to `CONTACT_NOTIFICATION_EMAIL`.                                                          |

Only `NEXT_PUBLIC_*` values reach the browser. Contact messages are always stored in MongoDB, so a missing or failing email provider never loses an enquiry. The message is flagged in the admin as not emailed.

## MongoDB Atlas setup

1. Create a project and a cluster (the free M0 tier is enough to start). Pick an EU region, e.g. Frankfurt, to keep data in the EU.
2. **Database Access:** create a database user with the _Read and write to any database_ role, or a custom role limited to the `fixmanit` database. Use a long generated password.
3. **Network Access:** allow `0.0.0.0/0`, because Vercel functions have no fixed IPs. Alternatively, use Atlas's Vercel integration or a private endpoint on paid tiers.
4. **Connect → Drivers:** copy the `mongodb+srv://…` string into `MONGODB_URI`. URL-encode any special characters in the password.

Collections and indexes are created automatically on first use. They include a unique slug per locale for posts, and TTL expiry for rate-limit records.

## First admin user

There is no public registration route. Create the first administrator from a machine that can reach the database:

```bash
npm run admin:create
```

The script prompts for email, name and password; the password is hidden as you type. It needs at least 12 characters, including letters and numbers. To run it without prompts, e.g. in CI:

```bash
ADMIN_EMAIL=you@fixmanit.com ADMIN_NAME="Your Name" ADMIN_PASSWORD='…' npm run admin:create
```

It reads `.env.local` automatically. To target production, export the production `MONGODB_URI` and `MONGODB_DB` in your shell first. Running it for an existing email promotes that account to admin, resets its password, unlocks it and revokes its sessions. Use this to recover a lost password.

Sign in at `/admin/login`. Admins create the other users in **Admin → Users** with these roles:

| Role   | Can                                                                                                    |
| ------ | ------------------------------------------------------------------------------------------------------ |
| author | Write and edit their own drafts; cannot publish                                                        |
| editor | Everything authors can, plus publish/schedule any post, manage categories, tags, projects and messages |
| admin  | Everything editors can, plus manage users and site settings, and delete messages                       |

## Deploying to Vercel

1. Push the repository to GitHub/GitLab and **import** it in Vercel. The framework preset is detected automatically; no build settings need changing.
2. **Storage → Create → Blob** and connect the store to the project. This adds `BLOB_READ_WRITE_TOKEN`.
3. **Settings → Environment Variables:** add the variables from the table above for _Production_. Set `NEXT_PUBLIC_SITE_URL` to the final domain. Use separate `AUTH_SECRET` values, and ideally a separate database, for _Preview_.
4. Deploy, then add the `fixmanit.com` domain under **Settings → Domains**. Redirect `www` to the apex, or the other way round, so it matches `NEXT_PUBLIC_SITE_URL`.
5. Create the first admin user (see above) against the production database.
6. In **Admin → Settings**, fill in the company details: legal address, registration number, VAT ID, contact email and phone. They appear in the footer, legal pages and structured data.
7. Verify the domain in **Google Search Console** and Bing Webmaster Tools using the verification fields, then submit `https://fixmanit.com/sitemap.xml`.

The build does not need database access: pages that read content fall back gracefully and refresh after deployment. `robots.txt` allows indexing only on the production deployment (`VERCEL_ENV=production`), so preview deployments are never indexed.

## How content works

- **Static pages** (services, industries, about, legal, homepage copy) live in `src/content` and `src/i18n/dictionaries`, one file per locale. Edit them in code and redeploy.
- **Projects, blog posts, categories, tags and settings** live in MongoDB and are edited in the admin. Until projects are added, the site shows the built-in FixmanHR and Foodnesi case studies. **Admin → Projects → Import defaults** copies them into the database for editing.
- **Publishing:** only posts with status _published_ and a publish date in the past are public, in the blog, the sitemap, RSS and every query. Drafts are visible only through the authenticated admin preview. Scheduled posts go live within about 15 minutes of their publish time; saving in the admin takes effect immediately.
- **Translations:** each post belongs to one locale. To link an English and a Slovenian version for hreflang and the language switcher, give both the same _translation key_. Nothing is translated automatically.
- **Images:** uploads accept JPEG, PNG, WebP, AVIF and GIF up to 4 MB. The server checks file signatures, not extensions; SVG is rejected.

## Blog drafts written by AI

Every four days Vercel Cron calls `/api/cron/draft-post` (schedule in `vercel.json`). The route takes the next unused topic from `src/content/blog-topics.ts`, writes it in English and Slovenian with the Claude API and saves both versions as **drafts**, with notes on what to fact-check. A reviewer gets an email; nothing is published until someone publishes it in the admin. Editors can also click **Write next draft now** on Admin → Posts.

Safeguards: no new drafts while three AI topics wait for review, at most one run per three days from the cron, a database lock against parallel runs, and unique topic keys and keywords (checked by `validateTopics()`). When the topic bank runs out, the cron proposes a new topic and rejects proposals that overlap existing ones. The editorial plan is in `blog/PLAN.md`.

## Security notes

- Passwords are hashed with bcrypt (cost 12). After 5 failed sign-ins an account is locked for 15 minutes, and sign-in attempts are rate-limited per IP and per email.
- Sessions are signed JWTs in an `HttpOnly`, `Secure`, `SameSite=Strict` cookie (`__Host-` prefix in production) with an 8-hour lifetime. Every request re-checks the user against the database, so deactivating a user or changing a role or password revokes their sessions.
- Server Actions are protected by Next.js's built-in Origin checks; the upload endpoint verifies the Origin itself. Every action re-checks authentication and role on the server.
- Post HTML is sanitized with an allowlist when saved and again when rendered.
- Security headers: CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, Referrer-Policy, Permissions-Policy, COOP. The admin is `noindex` and `no-store`. Static prerendering rules out per-request nonces, so the CSP allows inline scripts. Other script sources are restricted to the site and Google Tag Manager.

## Project structure

```
src/
  app/(site)/[locale]/   public pages (en, sl)
  app/(admin)/admin/     admin panel and login
  app/api/admin/upload/  image upload endpoint
  actions/               server actions (contact, auth, admin CRUD)
  components/            ui primitives, site, blog and admin components
  content/               static page content per locale
  data/                  cached database reads for public pages
  i18n/                  locale config and UI dictionaries
  lib/                   db, auth, SEO, JSON-LD, sanitization, email, rate limiting
  models/                Mongoose models
  proxy.ts               locale redirects and admin route guard
scripts/create-admin.mjs
```
