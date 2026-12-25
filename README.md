# Mahadev Enterprises website

Business website and product catalogue. Built with Next.js, TypeScript and
Tailwind CSS. It has no database to maintain.

## Changing details

- **Contact details:** `src/config/business.ts`. Phone, WhatsApp, address, email
  and hours are all here. Set one to `null` to hide it.
- **Products:** `src/data/products.ts`.
- **Photos:** `public/products/`. Portrait 4:5 photos (800 x 1000) fit best.

## Adding a product

Copy an entry in `src/data/products.ts` and change:

| Field | What to put |
| --- | --- |
| `id` | Any unique text |
| `category` | An existing category, or a new name to create one |
| `image` | For example `"/products/my-photo.webp"`, or `null` |
| `url` | The exact IndiaMART or Justdial listing link |
| `source` | `"indiamart"` or `"justdial"` |
| `featured` | `true` to show it on the home page |

## Enquiry emails

The contact form emails each enquiry to the `email` in `src/config/business.ts`.
Until this is set up, the form tells visitors it was not sent and offers
WhatsApp instead.

1. In the sending Gmail account, turn on 2-Step Verification.
2. Open https://myaccount.google.com/apppasswords and create an app password.
3. Copy `.env.example` to `.env.local` and fill in `SMTP_USER` (the Gmail
   address) and `SMTP_PASS` (the 16-letter app password).
4. Restart `npm run dev`, then send yourself a test enquiry.

Add the same two values in Vercel when you deploy. Never commit or share the app
password. Optional: `ENQUIRY_TO` sends enquiries to a different address, and
`SMTP_HOST` and `SMTP_PORT` use a provider other than Gmail.

## Running it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # preview at http://localhost:3000
npm run lint
npm run build    # production build
npm start        # run the production build
```

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New > Project** and import the repository. Keep
   the detected Next.js settings.
3. Under **Environment Variables**, add `SMTP_USER` and `SMTP_PASS`, plus
   `NEXT_PUBLIC_SITE_URL` if you have a domain.
4. Select **Deploy**. Changing it later needs a new deployment.

### Connecting your domain

1. In the project, open **Settings > Domains** and add your domain.
2. Add the DNS records Vercel shows at the company where you bought the domain.
3. Set `NEXT_PUBLIC_SITE_URL` to `https://your-domain` and redeploy, so Google
   sees the right address.
4. Add the domain in Google Search Console and submit `/sitemap.xml`.
