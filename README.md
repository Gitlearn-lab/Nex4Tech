# Nex4Tech Solution — Corporate Website

**INTELLIGENCE. SECURITY. INNOVATION.**
Official website for **Nex4Tech Solution — AI, Cybersecurity & IT Solutions**.

A fast, responsive, bilingual (English / Khmer) corporate website built with React, TypeScript, Vite and Tailwind CSS. It deploys **for free** to GitHub Pages with GitHub Actions.

---

## Contents

1. [Features](#features)
2. [Project structure](#project-structure)
3. [Run it on your computer](#run-it-on-your-computer)
4. [Edit website content](#edit-website-content)
5. [Contact form setup](#contact-form-setup)
6. [Deploy to GitHub Pages (free)](#deploy-to-github-pages-free)
7. [Update the website](#update-the-website)
8. [Connect the custom domain nex4tech.com](#connect-the-custom-domain-nex4techcom)
9. [SEO](#seo)
10. [Security notes](#security-notes)

---

## Features

- **Pages:** Home, About Us, Services (overview + 7 service detail pages), Solutions, Industries, Technology Partners (ecosystem), Contact Us, 404.
- **Bilingual:** English (default) and Khmer (Noto Sans Khmer). The language choice is remembered in the browser. New languages can be added.
- **Responsive and accessible:** works on mobile, tablet, laptop and desktop. Includes a sticky header, a services dropdown, a mobile menu, keyboard navigation, a skip link, focus styles and reduced-motion support.
- **Brand kit:** original SVG logos in `public/` (primary, horizontal, icon, white and favicon).
- **SEO:** a unique title, description, canonical link, Open Graph and Twitter card for every page, a sitemap, robots.txt and Organization structured data.
- **Fast:** inner pages are code-split, illustrations are inline SVG with no image downloads, and no unnecessary libraries are included.
- **Honest static hosting:** the contact form sends to a form service you configure, or opens the visitor's email app. It never pretends to save data.

## Project structure

```
├── .github/workflows/deploy.yml   # Build + deploy to GitHub Pages
├── public/                        # Copied as-is to the website root
│   ├── favicon.svg                # Favicon
│   ├── logo.svg                   # Primary (stacked) logo
│   ├── logo-horizontal.svg        # Horizontal logo
│   ├── logo-icon.svg              # Icon-only logo
│   ├── logo-white.svg             # White logo for dark backgrounds
│   ├── apple-touch-icon.png
│   ├── robots.txt                 # URL filled in at build time
│   └── images/                    # og-image (social sharing), icon-512
├── scripts/prerender.mjs          # Per-page HTML + SEO tags, 404.html, sitemap.xml
├── src/
│   ├── data/                      # ← EDIT CONTENT HERE
│   │   ├── company.ts             # Name, email, phone, address, social links, form endpoint
│   │   ├── services.ts            # 7 service divisions
│   │   ├── solutions.ts           # Solution categories
│   │   ├── industries.ts          # Industries
│   │   ├── partners.ts            # Technology ecosystem
│   │   ├── content.ts             # Why choose us, methodology, core values
│   │   ├── navigation.ts          # Main menu
│   │   ├── seo.json               # Page titles & meta descriptions
│   │   └── translations/          # en.ts, km.ts (UI text) + index.ts
│   ├── components/  layouts/  pages/  sections/  hooks/  i18n/  lib/  styles/
│   ├── App.tsx                    # Routes
│   └── main.tsx
├── index.html
├── package.json  vite.config.ts  tailwind.config.js  tsconfig*.json
└── .env.example
```

## Run it on your computer

Requirements: [Node.js](https://nodejs.org/) 18.18 or newer (20 or 22 LTS recommended).

```bash
npm install        # install dependencies
npm run dev        # start the dev server → http://localhost:5173/Nex4Tech/
npm run build      # production build into dist/
npm run preview    # preview the build → http://localhost:4173/Nex4Tech/
```

## Edit website content

You don't need to touch the page components to change content:

| To change… | Edit |
|---|---|
| Company name, email, **phone**, address, social links | `src/data/company.ts` |
| Services, their descriptions, lists and benefits | `src/data/services.ts` |
| Solutions / Industries / Ecosystem | `src/data/solutions.ts`, `industries.ts`, `partners.ts` |
| "Why choose us", methodology, values | `src/data/content.ts` |
| Buttons, headings, form labels, footer text | `src/data/translations/en.ts` and `km.ts` |
| Page titles and meta descriptions (SEO) | `src/data/seo.json` |

Each content item has an `en` and a `km` value, for example `{ en: 'Healthcare', km: 'សុខាភិបាល' }`.

- **Phone number:** `company.phone` is empty, so the phone number is hidden everywhere. Set it (for example `'+855 12 345 678'`) and it appears on the Contact page and in the footer.
- **Map:** the Google Map on the Contact page appears only once you set `company.address`.
- **Adding a service:** add an object to `services.ts`. Then add its URL (`/services/<slug>`) to `seo.json` so it gets its own pre-rendered page and appears in the sitemap.
- **Khmer copy:** the Khmer text was written for this project. Have a native Khmer speaker review it before launch.
- **Adding a language:** add the code to `LANGUAGES` in `src/data/types.ts`, create `translations/<code>.ts`, register it in `translations/index.ts`, and add the new key to each `{ en, km }` content object. TypeScript will tell you about anything missing.

## Contact form setup

GitHub Pages only serves static files. It **cannot** receive form submissions by itself, so the form works in one of two ways:

**Option 1 — form service (recommended).** Create a free form with [Formspree](https://formspree.io), [Getform](https://getform.io) or [Web3Forms](https://web3forms.com) and copy its endpoint URL (for example `https://formspree.io/f/abcdwxyz`). Then add it in **one** of these places:
- GitHub repo → **Settings → Secrets and variables → Actions → Variables → New repository variable**: name `VITE_FORM_ENDPOINT`, value the endpoint URL. This is the recommended place, and the workflow passes it to the build.
- or, for local testing, a `.env.local` file (see `.env.example`). Don't commit it.

The site sends the form with `fetch` and shows a success or error message based on the provider's real response. The endpoint URL is public by design. **Never** put a secret API key in it.

**Option 2 — email fallback (default).** When no endpoint is set, clicking the button opens the visitor's email app with a pre-filled message to `info@nex4tech.com`, and the page says clearly that nothing is sent until the visitor presses send.

## Deploy to GitHub Pages (free)

### 1. Create a free GitHub account
Go to <https://github.com/signup> and follow the steps. Verify your email address.

### 2. Create the repository
On GitHub, click **+ → New repository**, enter a name (for example `Nex4Tech`) and choose **Public**.
> ⚠️ On a **free** GitHub plan, GitHub Pages only works for **public** repositories. A private repository needs a paid plan (GitHub Pro / Team).

### 3. Upload or push the source code
**Using Git (recommended):**
```bash
cd nex4tech-website
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/Nex4Tech.git
git push -u origin main
```
**Without Git:** on the repo page, click **Add file → Upload files** and drag in every file and folder *except* `node_modules/` and `dist/`. The hidden `.github` folder must be included. If your browser hides it, use Git or GitHub Desktop instead.

### 4. Turn on GitHub Pages with GitHub Actions
Repository → **Settings → Pages → Build and deployment → Source: _GitHub Actions_**.

### 5. Deploy
Every push to `main` runs `.github/workflows/deploy.yml`, which:
1. installs dependencies (`npm ci`)
2. builds the site (`npm run build`)
3. uploads the `dist/` artifact
4. deploys it to GitHub Pages

Follow the progress in the **Actions** tab. To deploy before your first push to `main`, open **Actions → Deploy website to GitHub Pages → Run workflow**.
Your site will be live at:

```
https://YOUR-GITHUB-USERNAME.github.io/Nex4Tech/
```

The base path (`/Nex4Tech/`) and the full site URL are detected automatically from your Pages settings. If you rename the repository, it still works without code changes.

### 6. Update the website after changes
```bash
# edit files in src/data/... then:
npm run build            # optional local check
git add .
git commit -m "Update services content"
git push
```
The site redeploys automatically within a minute or two. If you don't use Git, upload the changed files on GitHub and commit. That triggers the same deployment.

## Connect the custom domain nex4tech.com

> First **register `nex4tech.com`** with a domain registrar (for example Cloudflare, Namecheap or GoDaddy) if you don't own it yet. Nothing in this project assumes the domain is already registered.

**1. (Recommended) Verify the domain with GitHub.** Go to GitHub → your profile **Settings → Pages → Add a domain**. Add the TXT record it shows at your DNS provider. This protects against domain takeover.

**2. Create the DNS records** at your DNS provider:

| Type | Name / Host | Value |
|---|---|---|
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `AAAA` (optional, IPv6) | `@` | `2606:50c0:8000::153` |
| `AAAA` (optional) | `@` | `2606:50c0:8001::153` |
| `AAAA` (optional) | `@` | `2606:50c0:8002::153` |
| `AAAA` (optional) | `@` | `2606:50c0:8003::153` |
| `CNAME` | `www` | `YOUR-GITHUB-USERNAME.github.io` |

Remove any other A/AAAA/CNAME records on `@` and `www` that point elsewhere (for example a registrar "parking" page). If you use Cloudflare, set these records to **DNS only** (grey cloud) until HTTPS is issued.

**3. Set the domain in GitHub.** Repository → **Settings → Pages → Custom domain** → enter `www.nex4tech.com` → **Save**. GitHub then redirects `nex4tech.com` to `www` automatically.

**4. Enable HTTPS.** DNS can take from a few minutes to 24 hours to update. When the DNS check passes, tick **Enforce HTTPS**. The free certificate is issued automatically.

**5. Redeploy.** Go to **Actions → Deploy website to GitHub Pages → Run workflow**, or push any commit. The workflow detects the custom domain, so the site is rebuilt with base path `/`, and canonical URLs and the sitemap use `https://www.nex4tech.com`.

**About the CNAME file:** with GitHub **Actions** deployments, the custom domain is stored in the repository's Pages settings. **No `CNAME` file is needed**, and this project intentionally doesn't include one. Adding the domain therefore can't break the `github.io` deployment, and removing the domain later switches back automatically.

## SEO

- Per-page `<title>`, meta description, canonical URL, Open Graph and Twitter card tags are pre-rendered into each page's HTML (`scripts/prerender.mjs`, using `src/data/seo.json`). They are also kept in sync at runtime.
- `sitemap.xml` and `robots.txt` are generated with the correct site URL on each build.
- Organization structured data (JSON-LD) on the home page uses only verified information: name, email, country, logo and website.
- After going live, submit `https://YOUR-SITE/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

## Security notes

- No backend, database, API keys, passwords or secrets are in this repository. Keep it that way: everything in `src/` and `public/` is publicly visible.
- `.env*` files are git-ignored. Any `VITE_*` value is **public** once built.
- External links open with `rel="noopener noreferrer"`.
- **Content Security Policy:** production pages carry a CSP `<meta>` tag (see `securityHeaders()` in `vite.config.ts`). It only allows scripts from this site, styles and fonts from this site and Google Fonts, form submissions to your configured form service, and the Google Maps embed. If you add a new external service (analytics, chat widget, video embed), add its domain there or the browser will block it.
- **Referrer policy:** `strict-origin-when-cross-origin`, so full page addresses aren't leaked to other sites.
- **Dependabot** (`.github/dependabot.yml`) opens weekly pull requests to keep npm packages and GitHub Actions up to date. Review and merge them; each merge redeploys the site.
- **Repository settings** (enabled once): secret scanning and push protection, Dependabot alerts and security updates, and branch protection on `main` (no force-pushes or branch deletion).
- **Your GitHub account:** turn on two-factor authentication (GitHub → Settings → Password and authentication). Anyone who controls the account controls the website.
- **Licence:** the code is public only so it can be hosted for free. `LICENSE` reserves all rights; the Nex4Tech name, logo and content may not be reused without permission.
- The Technology Partners page lists technology ecosystems only and carries a disclaimer. Don't add "Partner", "Certified" or "Authorized reseller" wording unless you hold that status in writing.

---

© Nex4Tech Solution. Third-party names are trademarks of their respective owners.
