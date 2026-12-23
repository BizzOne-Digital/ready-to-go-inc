# Ready To Go Inc. website

Executive limousine website with a fleet catalog, quote basket, and quote and contact forms. Built with Next.js (App Router), TypeScript, Tailwind CSS, Motion, React Hook Form, Zod, and Nodemailer. There is no database, admin panel, or login.

## Local setup

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` | Code checks |
| `npm run images` | Convert photos from `image-drop/` for the website |

## Adding photos

1. Put the photos in `image-drop/`, named as below. JPG, PNG, WebP, and AVIF all work.
2. Run `npm run images`. Each photo is cropped from its center, resized, and saved to `public/images/`.
3. Check the pages, then commit `public/images/`. The originals in `image-drop/` are not committed.

The social sharing image is created from `hero-home` automatically.

| Names | Size |
|---|---|
| `hero-home` | 2400 x 1350 |
| `hero-fleet`, `hero-contact` | 2400 x 1000 |
| `cta-skyline` | 2400 x 800 |
| `about-chauffeur` | 1600 x 1067 |
| `fleet-`, `interior-`, `detail-` + `sedan`, `suv`, `sprinter`, `limousine` | 1600 x 1000 |
| `service-corporate`, `service-airport`, `service-night`, `service-wedding` | 1200 x 800 |

Images that have not been supplied show a labelled placeholder.

## Managing the fleet

Edit `data/vehicles.ts`. All current entries are samples. For each confirmed vehicle:

1. Set a unique `slug` (used in the URL), `name`, `category`, `summary`, `description`, and `services`.
2. Add `passengers`, `luggage`, and `amenities` only once confirmed. Missing values show as "Confirmed with your quote".
3. For its own photos, save them in `public/images/`, import them in `data/images.ts`, and list them under `images`. An `https://images.unsplash.com/...` URL also works.
4. Remove `isSample: true`. This removes the sample label, allows search engines to index the page, and adds it to the sitemap.
5. Set `featured: true` on up to four vehicles for the homepage.

Other content: `data/business.ts` (contact details, menu, reasons to choose us) and `data/services.ts`.

## Email (SMTP)

| Variable | Value |
|---|---|
| `SMTP_HOST`, `SMTP_PORT` | Mail server. Use port 465 for SSL or 587 for STARTTLS |
| `SMTP_USER`, `SMTP_PASS` | Mail account login |
| `SMTP_FROM` | Sender, for example `Ready To Go Inc. <quotes@your-domain.com>` |
| `CONTACT_EMAIL` | Inbox that receives requests |
| `NEXT_PUBLIC_SITE_URL` | Live address without a trailing slash |

For Gmail, use `smtp.gmail.com`, port 465, and a Google App Password (requires 2-Step Verification), not the normal account password.

Each submission emails the business, then sends the customer an acknowledgment. Without SMTP settings the forms show an error with the phone number and email address. No request is stored, so a failed email is not saved anywhere.

Spam protection: hidden field, minimum fill time, same-origin check, and 5 requests per 10 minutes per IP address. The IP limit is held in memory per server instance, so on Vercel it is a basic safeguard. If spam becomes a problem, add a CAPTCHA or a Vercel Firewall rate-limit rule.

## Deploying to Vercel

1. Push the project to a Git repository and import it in Vercel. The default Next.js settings work.
2. Add all variables from `.env.example` under Settings > Environment Variables.
3. Connect the domain, set `NEXT_PUBLIC_SITE_URL` to it, and redeploy.
4. Submit one quote request and one contact message, and confirm that all four emails arrive.

## Needed from the client

- Confirmed fleet: names, photos, passenger and luggage capacity, amenities
- Official logo, which replaces `components/shared/logo.tsx`, `app/icon.svg`, `app/apple-icon.png`, and `public/logos/`
- SMTP credentials and the preferred sender address
- Domain ownership and DNS access
- Approval of the website copy
- An approved payment workflow, if online payment is wanted later. Payment method is currently recorded as a preference only.
