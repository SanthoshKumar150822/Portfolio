# Santhosh Kumar — Ubuntu-themed Portfolio

A personal portfolio styled as a working **Ubuntu 20.04 desktop** in the browser. Visitors boot the "machine", open apps from the dock, and explore my work the way they would on a real desktop.

**Live site:** https://santhoshkumar150822.github.io/Portfolio/

Built with **Next.js**, **React** and **Tailwind CSS**. Role: AWS DevOps & Cloud Engineer (IoT and software development background).

---

## What's inside

| App | What it does |
|---|---|
| **About Santhosh** | Opens my full portfolio: About, Projects, Achievements (certificates and snaps), Research and Contact |
| **Google Chrome** | Opens the portfolio by default. Type a web address to browse (sites that block embedding use the ↗ button to open in a new tab) |
| **Terminal** | A small simulated bash shell: `ls`, `cd`, `pwd`, `echo`, `clear`, `mkdir`, `about-santhosh`, `chrome`, `code`, `spotify`, `settings`, `trash`, `sendmsg` |
| **Visual Studio Code** | Browse this repository in a VS Code-style viewer |
| **Spotify** | Embedded playlist |
| **Contact Me** | A gedit-style form that sends me an email (optional, see below) |
| **Calc, Settings, Trash** | Calculator, wallpaper and theme settings, and a trash bin |
| **GitHub, LinkedIn** | Quick links to my profiles |

Desktop features: boot screen, lock screen, draggable and resizable windows, right-click menu, dock, app launcher, and wallpaper switching.

## Tech stack

- [Next.js](https://nextjs.org/) 13 (static export) and [React](https://react.dev/) 18
- [Tailwind CSS](https://tailwindcss.com/) 3
- [EmailJS](https://www.emailjs.com/) for the contact form
- GitHub Actions and GitHub Pages for deployment

## Run locally

Requires **Node.js 16 or newer**.

```bash
git clone https://github.com/SanthoshKumar150822/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build    # production build
npm run export   # static export to ./out (run after build)
```

## Contact form (optional)

The **Contact Me** app sends messages through EmailJS. To enable it:

1. Create an [EmailJS](https://www.emailjs.com/) account, an email service and a template.
2. Create a `.env.local` file in the project root:

   ```env
   NEXT_PUBLIC_USER_ID=your_public_key
   NEXT_PUBLIC_SERVICE_ID=your_service_id
   NEXT_PUBLIC_TEMPLATE_ID=your_template_id
   ```

3. Optional analytics: `NEXT_PUBLIC_TRACKING_ID=G-XXXXXXXXXX` (Google Analytics 4).

Without these values the site works normally. The form just won't send, and analytics is skipped.

## Deployment (GitHub Pages)

Every push to `main` runs `.github/workflows/gh-deploy.yml`, which builds the site, exports it, and publishes it to the `gh-pages` branch.

1. In the repository go to **Settings → Pages**.
2. Set **Source** to *Deploy from a branch*, branch **`gh-pages`**, folder **`/ (root)`**.
3. (Optional) Add the four `NEXT_PUBLIC_*` values above under **Settings → Secrets and variables → Actions** so the contact form and analytics work on the live site.

The site is served under `/Portfolio/`, so the workflow sets `BASE_PATH=/Portfolio` for the build. Local development is unaffected. If you rename the repository, update `BASE_PATH` in the workflow.

## Project structure

```
.
├── apps.config.js            App registry: icons, dock favourites, desktop shortcuts
├── next.config.js            Base path for GitHub Pages (BASE_PATH)
├── components/
│   ├── apps/                 Desktop apps (chrome, terminal, vscode, spotify, gedit, ...)
│   ├── base/                 Window, dock and app-icon building blocks
│   ├── screen/               Boot screen, lock screen, desktop, navbar
│   ├── SEO/Meta.js           Title, description and social-share tags
│   └── ubuntu.js             Top-level desktop state
├── pages/                    Next.js entry points
├── public/
│   ├── portfolio/            The standalone portfolio shown in "About Santhosh" and Chrome
│   ├── images/               Logos, wallpapers, profile photo
│   └── themes/Yaru/          Ubuntu Yaru icons
└── .github/workflows/        GitHub Pages deployment
```

## Customising

- **Add, remove or reorder apps:** edit `apps.config.js`.
- **Change the portfolio content:** edit the HTML in `public/portfolio/` (`index.html` for the main page, `projects/` for project pages, `achievements/` for certificates and snaps).
- **Change the favicon:** replace `public/images/logos/fevicon.png`, then bump the `?v=` number in `components/SEO/Meta.js`.
- **Change the terminal's files and commands:** edit `components/apps/terminal.js`.
- **Change the Spotify playlist or VS Code repo:** edit `components/apps/spotify.js` and `components/apps/vscode.js`.

## Contact

- LinkedIn: [santhosh-kumar-150822-p](https://www.linkedin.com/in/santhosh-kumar-150822-p/)
- GitHub: [@SanthoshKumar150822](https://github.com/SanthoshKumar150822)
- Email: santhoshkumar150822@gmail.com

## License

Released under the [MIT License](LICENSE).
