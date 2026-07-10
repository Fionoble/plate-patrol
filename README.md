# Provisions — moved 📦

> **This repo is archived.** Provisions now lives in the private
> [`republic`](https://github.com/Fionoble/republic) monorepo
> (`apps/provisions`), where it runs on the Republic Ledger — synced,
> local-first, deployed on Cloudflare Pages. **The app is alive and well at
> https://provisions.fio.dev**; existing data migrates onto the Ledger
> automatically on first load. This repo remains as history.

A meal and nutrition tracker built as a Progressive Web App. Log what you eat, hit your calorie and macro targets, and get AI help estimating nutrition — all from your phone, with your data kept on your device.

> 🌱 **A personal project.** Provisions is just one of a handful of small PWAs I build for myself to help with everyday life — not a commercial product, just my own everyday tools.

## Features

- **Daily dashboard** — Calorie ring and protein/carbs/fats macro breakdown against your goals, organized by breakfast, lunch, dinner, and snacks
- **Fast logging** — Add foods from recent items, type them in manually, scan a barcode, or describe a meal and let AI estimate the nutrition
- **AI nutrition estimates** — Describe a meal (or snap a photo) and the app estimates calories and macros; scan a packaged nutrition label to pull values automatically
- **AI-suggested goals** — Generate sensible daily calorie and macro targets from your profile
- **AI chat** — Ask a nutrition assistant questions in context of what you've logged
- **History** — Look back over previous days and what you ate
- **Barcode lookup** — Scan product barcodes, with a local cache for foods you've scanned before
- **Privacy-first** — Data stays on your device (IndexedDB). Bring your own AI key
- **Installable PWA** — Add to your home screen; works offline with a service worker

## Tech Stack

- **UI**: [Preact](https://preactjs.com/) + TypeScript
- **Build**: [Vite](https://vite.dev/)
- **Routing**: [preact-iso](https://github.com/preactjs/preact-iso)
- **Storage**: IndexedDB via [idb](https://github.com/jakearchibald/idb)
- **Barcode scanning**: [html5-qrcode](https://github.com/mebjas/html5-qrcode)
- **PWA**: [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) + Workbox
- **AI**: Anthropic (Claude) or OpenAI — you provide your own API key

## Getting Started

```bash
git clone https://github.com/Fionoble/plate-patrol.git
cd plate-patrol
pnpm install
pnpm dev
```

Requires [Node.js](https://nodejs.org/) 18+ and [pnpm](https://pnpm.io/). The dev server runs at `http://localhost:5173`.

### Build

```bash
pnpm build
pnpm preview
```

## Using Provisions

1. Open **Settings** and add your AI API key (Anthropic or OpenAI) to enable AI estimates, label scanning, and chat
2. Set your nutrition goals manually, or let AI suggest them from your profile
3. From the dashboard, tap a meal and add food via **Recent**, **Manual**, **Scan**, or **AI**
4. Watch the calorie ring and macros update through the day; review past days under **History**

### Install on your phone

- **iOS (Safari)** — Share → Add to Home Screen
- **Android (Chrome)** — Menu → Install app

## License

ISC
