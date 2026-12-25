# Native Bounty

Website for Native Bounty. React, TypeScript and Vite.

    npm install
    npm run dev       # work on the site
    npm run build     # production build in dist/

Contact details, baskets, crops and most lists are in `src/data/site.ts`.

## Deployment

Every push to `main` builds the site and uploads `dist/` to cPanel
(`.github/workflows/deploy.yml`). Pull requests are built but not uploaded.

### One-time setup

1. In cPanel, open **FTP Accounts** and create an account, for example `deploy`.
   Set **Directory** to the website's own folder (`public_html` for the main domain).
   cPanel suggests `public_html/deploy`; remove the `/deploy` part.
2. In GitHub, open **Settings > Secrets and variables > Actions** and add three
   repository secrets:
   - `FTP_SERVER`: the server name shown under "Configure FTP Client" in cPanel
   - `FTP_USERNAME`: the full name, for example `deploy@nativebounty.co.ke`
   - `FTP_PASSWORD`: that account's password
3. Open **Actions > Build and deploy to cPanel > Run workflow**. Leave "Dry run"
   ticked first to see what would change, then run it again unticked to go live.

The upload replaces `index.html` and `.htaccess` in that folder, so back up an
existing site first. It only removes files that it uploaded itself.
