# Santhosh Kumar — Ubuntu-themed Portfolio

Personal portfolio of **Santhosh Kumar**, styled as a Ubuntu 20.04 desktop simulation, built with Next.js & Tailwind CSS.

Content (About, Education, Skills, Projects, Achievements, Research, Resume) is presented as apps inside a simulated Ubuntu desktop. Licensed under MIT (see `LICENSE`).

## Run locally

```
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```
npm run build
```

builds the production bundle.

## Contact form (optional)

The "Contact Me" app (gedit) sends messages via [EmailJS](https://www.emailjs.com/). To make it work:

1. Create an EmailJS account and a service (Gmail/Outlook).
2. Create a `.env` file in the project root:

```
NEXT_PUBLIC_USER_ID = 'YOUR_USER_ID'
NEXT_PUBLIC_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
NEXT_PUBLIC_SERVICE_ID = 'YOUR_SERVICE_ID'
```

Without this, the form UI still works but sending will silently no-op.


## Structure

- `components/apps/santhosh.js` — the "About Santhosh" app (About / Education / Skills / Projects / Achievements / Research / Resume tabs)
- `components/apps/gedit.js` — Contact Me
- `components/apps/terminal.js` — a small simulated bash shell
- `components/apps/chrome.js`, `settings.js`, `trash.js`, `calc.js` — supporting desktop apps
- `apps.config.js` — the app registry (icons, favourites, desktop shortcuts)
- `public/images/santhosh/` — profile photo, project photos, certificates & snaps copied from `Portfolio-main`
