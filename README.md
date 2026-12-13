This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Order alerts on WhatsApp

Every new order is forwarded to **+92 339 4015589** (`app/lib/notifications/whatsapp.ts`). The store phone number lives in one place: `app/lib/store-contact.ts`.

Choose one provider in `.env.local`:

- **CallMeBot (free, recommended)**
  1. From the shop phone, send `I allow callmebot to send me messages` on WhatsApp to `+34 644 51 95 23`.
  2. Save the API key it replies with as `CALLMEBOT_API_KEY`.
- **Meta WhatsApp Cloud API** — `WHATSAPP_CLOUD_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID` (add `WHATSAPP_TEMPLATE_NAME` / `WHATSAPP_TEMPLATE_LANG` for business-initiated template messages).
- **UltraMsg** — `ULTRAMSG_INSTANCE_ID`, `ULTRAMSG_TOKEN`.
- **Twilio** — `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM`.
- **Custom bridge** — `ORDER_WHATSAPP_WEBHOOK_URL` (receives `POST { "to": "...", "message": "..." }`) and optional `ORDER_WHATSAPP_WEBHOOK_TOKEN`.

If no provider is configured the order still succeeds; the customer can forward it with the "Send this order on WhatsApp" link on the confirmation screen.

