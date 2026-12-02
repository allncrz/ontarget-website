# On-Target IT Solutions — Multi-page static website

Each page has its own folder and `index.html`. Shared design and scripts live in `css/` and `js/`; all imagery is in `assets/`.

- `/index.html` — Home overview
- `/services/index.html` — Services
- `/products/index.html` — Full product brand gallery
- `/projects/index.html` — Projects and image viewer
- `/contact/index.html` — Contact information
- `/request-quote/index.html` — Quotation form

## Deploy from the desktop to Cloudflare

Open a new terminal in `C:\xampp\htdocs\ontarget-website`.

First-time setup on another computer (requires Node.js LTS):

```powershell
npm.cmd ci
npm.cmd run cf:login
```

Log in to the Cloudflare account that owns the existing `ontarget-website` Worker and approve Wrangler in the browser. Chrome dashboard login alone does not authenticate the CLI.

After editing and testing the local website, publish updates with:

```powershell
npm.cmd run deploy
```

This updates the existing Worker at https://ontarget-website.allancepaulcruz22.workers.dev/ and preserves the same URL. Any custom domain attached to this Worker will serve the update too. No Git push is required.

To validate the deployment package without publishing:

```powershell
npm.cmd run deploy:check
```

The preparation script copies only public website files into `.cloudflare-assets/`. Repository data, dependency files, and deployment tooling stay out of the published assets. Add new public top-level files or folders to `publicEntries` in `scripts/prepare-deploy.cjs` when needed. Keep API tokens and other credentials out of website files.

On this desktop, portable Node.js is installed under `%LOCALAPPDATA%\OnTargetTools` and added to the user PATH. Reopen your terminal after installation so `npm.cmd` is available.

The quote form is static: it prepares/copies the inquiry; it does not send an email or save data without a backend. Some client logos are externally hosted and may fail to load; fallback text is provided.


Hero enhancement: The home hero fills almost the entire first viewport (minus the navigation), with a sequential post-spinner reveal of image, heading, supporting copy, buttons, and highlights. Reduced-motion preferences are respected.
