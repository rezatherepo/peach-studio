# Peach Studio

A clean, minimal frontend for a personal video studio: pick a scene (or describe your own with Freeform), add one photo, and get a short personalized video. Tasteful, general-audience copy.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui (Base UI)**, **framer-motion** and **lucide-react**.

> Frontend-only build. All data is mocked and persisted in `localStorage` — no backend, auth, storage or rendering service is connected yet.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## What is in the app

| Route | What it is |
|---|---|
| `/` | Explore: hero, scene catalog (48 scenes, 16 category chips), filters, how it works, pricing, FAQ |
| `/scenes/[slug]` | Scene detail page |
| `/create/[sceneId]` | Create flow for a preset scene (photo picker, quality, quote, Studio locks, free trial) |
| `/create/freeform` | Freeform composer: prompt + enhancer, 5–30 s, 480p/720p/1080p, reference video, Photo mode |
| `/jobs/[id]` | Render progress, result, watermarked preview → unlock clean 1080p |
| `/library` | Private library of renders (processing / ready / failed · refunded), search, delete |
| `/peaches` | Peaches balance, plans (monthly/annual), top-up packs, checkout modal, ledger, flash bonus |
| `/account` | Profile, saved photos, privacy & data, 18+ confirmation |
| `/invite` | Referral page |
| `/notifications` | Notification centre |
| `/signin`, `/signup` | Mock auth (Google / Telegram / email code `123456`) |
| `/support`, `/report`, `/faq`, `/safety`, `/terms`, `/privacy` | Help, safety and legal pages |
| `/admin` | Operator console (Overview, Scenes, Jobs, Settings) |

## Project layout

- `app/` — routes (App Router)
- `components/` — shared UI (`peach-ui.tsx`, `photo-picker.tsx`, `growth-overlays.tsx`, `ui/*`)
- `lib/` — contexts and data (`data.ts`, `pricing.ts`, `user-context.tsx`, `renders-context.tsx`, `photos-context.tsx`, `i18n.tsx`, `analytics.ts`, `flags.ts`)
- `public/` — icons, manifest, service worker

## Demo notes

- A signed-in demo user starts on the **Starter** plan with **1,260 Peaches** and an unused free trial.
- The try-free scene is **Soft focus** (`/create/soft-focus`).
- Sign-in demo code: `123456`.
- "Reset demo data" lives in the avatar menu.
- Age confirmation, welcome tour, install prompt and announcement dismissal are remembered in `localStorage`.

## Next steps (not built yet)

- Wire auth and the Peaches ledger to Supabase (Postgres + RLS)
- Store uploads and outputs in Cloudflare R2 / Stream
- Replace mock renders with a RunPod serverless ComfyUI worker
- Complete the operator console (Events, Moderation, Refunds) and full analytics instrumentation
