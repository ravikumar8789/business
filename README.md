# business

Ravi Kumar's sample websites for local businesses in Kolkata, built with Next.js (App Router). Deploys on Vercel with default settings.

## Pages

| Path | Page |
|---|---|
| `/` | Home page: one line about the service, plus WhatsApp and email |
| `/websites` | All demo websites |
| `/websites/roys-core-fit` | Roy's Core Fit demo |
| `/websites/pushpa-fitness-centre` | Pushpa Fitness Centre demo |
| `/websites/cafelogy` | Cafelogy demo |
| `/websites/double-dakers-lane` | Double Daker's Lane demo |

Old links under `/gym/...` and `/cafe/...` redirect to `/websites/...`.

Every page is generated as static HTML at build time.

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy on Vercel

Import this repository in Vercel (**Add New → Project**). It detects Next.js, so leave every setting as it is and press **Deploy**.

## Add a new demo

1. Save the one-page design as `content/demos/<slug>.html`.
2. Add an entry for it in `lib/demos.ts` with a label (gym, cafe, shop…) and a short summary. It appears on `/websites` and at `/websites/<slug>`.

## Notes

- Every demo has a bar at the top saying it is a sample and not the business's official site. Prices and photos are placeholders.
- The site is set to `noindex` and `public/robots.txt` blocks crawlers, so the demos never show up in Google as a business's site. Take these out for a client's real site.
- Contact details live in `lib/contact.ts`.
- No database yet. A contact form can use Supabase later.
