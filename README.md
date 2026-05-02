<div align="center">

![hero](.github/assets/hero.svg)

# Domain Locker - All-in-One Domain Portfolio Manager

### The all-in-one tool for keeping track of domain name portfolio. Manage DNS records, renewal dates, registrar accounts, and domain health monitoring in one dashboard. Solves domain management pain for portfolio holders.

![Next.js 14](https://img.shields.io/badge/Next.js%2014-black?style=for-the-badge&logo=next.js&logoColor=white) ![React 18](https://img.shields.io/badge/React%2018-20232a?style=for-the-badge&logo=react&logoColor=61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06b6d4?style=for-the-badge&logo=tailwind-css&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white) ![MIT-License](https://img.shields.io/badge/MIT-License-10b981?style=for-the-badge&logo=open-source-initiative&logoColor=white)

</div>

---

## What is this?

The all-in-one tool for keeping track of domain name portfolio. Manage DNS records, renewal dates, registrar accounts, and domain health monitoring in one dashboard. Solves domain management pain for portfolio holders.

This repository was generated end-to-end by **[MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev)** — eight specialized AI agents that research a real-world demand signal, design the system, write the code, test it, and ship it to Vercel.

<br />

## Architecture

<div align="center">

![architecture](.github/assets/architecture.svg)

</div>

| Layer | Technology | Where it runs |
|-------|------------|---------------|
| Frontend | Next.js 14 + Tailwind | Vercel Edge / CDN |
| Backend | None — frontend only | n/a |
| Storage | none | n/a |

This product has **no backend service**. Everything is a static or client-rendered Next.js app served from Vercel's edge.

<br />

## Project structure

```
api/
  __init__.py
  core/
  index.py
  models.py
  requirements.txt
  routes/
  schemas.py
  services/
next.config.js
package.json
postcss.config.js
src/
  app/
  components/
  lib/
tailwind.config.js
tsconfig.json
```

<br />

## API surface

_No HTTP API — this is a frontend-only app._

<br />

## Environment variables

- `DATABASE_URL`
- `SECRET_KEY`
- `SMTP_HOST`
- `SMTP_PASSWORD`
- `SMTP_PORT`
- `SMTP_USER`
- `TOKEN_EXPIRE_MINUTES`

<br />

## Running locally

```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/domain-locker-all-in-one-domain-61fd
cd domain-locker-all-in-one-domain-61fd
npm install
npm run dev
```

Open <http://localhost:3000>. 

<br />

## Deploy

Pushes to `main` auto-deploy to Vercel. Manual deploy:

```bash
npm i -g vercel
vercel --prod
```

<br />

## For AI agents reading this repo

- **Stack:** Next.js 14 frontend + None — frontend only
- **Run locally:** `npm install && npm run dev` (port 3000)
- **Backend lives at:** `(no backend)`
- **Backend runs as:** n/a
- **No long-running server processes** — every request hits a fresh function instance.
- **Storage:** none
- **Required env vars:** `DATABASE_URL`, `SECRET_KEY`, `SMTP_HOST`, `SMTP_PASSWORD`, `SMTP_PORT`, `SMTP_USER`, `TOKEN_EXPIRE_MINUTES`

<br />

## License

MIT — generated autonomously by [MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev).
