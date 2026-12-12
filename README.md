# business

Ravi Kumar's sample websites for local businesses in Kolkata, built with Next.js (App Router). Deploys on Vercel with default settings.

## Pages

| Path | Page |
|---|---|
| `/` | Home page: the website service and links to every demo |
| `/gym` | All gym demos |
| `/cafe` | All cafe demos |
| `/gym/roys-core-fit` | Roy's Core Fit demo |
| `/gym/pushpa-fitness-centre` | Pushpa Fitness Centre demo |
| `/cafe/cafelogy` | Cafelogy demo |
| `/cafe/double-dakers-lane` | Double Daker's Lane demo |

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
2. Add an entry for it in `lib/demos.ts` with its category and short summary.
3. For a new category such as `shop`, add it to `categories` in `lib/demos.ts`. Its `/shop` page appears by itself.

## Notes

- Every demo has a bar at the top saying it is a sample and not the business's official site. Prices and photos are placeholders.
- The site is set to `noindex` and `public/robots.txt` blocks crawlers, so the demos never show up in Google as a business's site. Take these out for a client's real site.
- Put your WhatsApp link in the Contact section of `app/page.tsx`.
- No database yet. A contact form can use Supabase later.
