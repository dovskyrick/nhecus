# HIL — Firebase Hosting + nhecus.com

The site moves from GitHub Pages to **Firebase Hosting** (project `nhecus-8a546`), the same way
dovsky.com is hosted. Claude has already written the workflows; these are the clicks only you can do.

## 1. [ ] Turn on Hosting
Firebase console → nhecus project → Build → Hosting → Get started. Click through the wizard, but skip
the "firebase init" / "deploy" commands: the GitHub workflow does the deploying.

## 2. [ ] Give GitHub permission to deploy (service-account secret)
The workflows expect a repo secret named **`FIREBASE_SERVICE_ACCOUNT_NHECUS_8A546`**. Pick **one** way:
- **Easiest (CLI on your computer):** in a checkout of this repo, run `cd website`, then `npx firebase-tools login`,
  then `npx firebase-tools init hosting:github`. Choose repo `dovskyrick/nhecus`. When it asks to set up
  workflows or overwrite files, answer **No**: they already exist. It creates the service account and uploads the
  secret for you; check the secret's name matches the one above.
- **By hand:** Google Cloud console (project nhecus-8a546) → IAM & Admin → Service accounts → Create:
  give it the roles *Firebase Hosting Admin*, *API Keys Viewer* and *Cloud Run Viewer*. Then Keys → Add key → JSON.
  In GitHub: nhecus repo → Settings → Secrets and variables → Actions → **Secrets** → New repository secret,
  name `FIREBASE_SERVICE_ACCOUNT_NHECUS_8A546`, paste the whole JSON. Delete the JSON file afterwards.
  Never commit it.

## 3. [ ] First deploy
Actions tab → **Deploy live** → Run workflow. When it is green, the site is at
**https://nhecus-8a546.web.app** (and `/admin/` for the back-office).

## 4. [ ] Connect nhecus.com
Firebase → Hosting → **Add custom domain** → `nhecus.com` (then once more for `www.nhecus.com`, set to redirect
to nhecus.com). Firebase shows the DNS records to use.

## 5. [ ] Namecheap DNS
Namecheap → Domain List → Manage → Advanced DNS. **Delete** the old GitHub Pages records (the four
`185.199.x.153` A records and the `www` CNAME to dovskyrick.github.io) and any parking records. Then add exactly
the records Firebase showed: usually a TXT record for verification and A record(s) for `@`, plus what it lists for `www`.
Wait for Firebase to say *Connected*; the HTTPS certificate can take up to a few hours.

## 6. [ ] Firebase login domain
Authentication → Settings → Authorized domains: make sure `nhecus.com` and `www.nhecus.com` are listed
(`nhecus-8a546.web.app` and `.firebaseapp.com` usually are already). Otherwise the back-office sign-in fails.

## 7. [ ] Switch off GitHub Pages
nhecus repo → Settings → Pages: remove the custom domain if you set one, then under Build and deployment
choose **Unpublish site** / source *None*. The old Pages workflow has been deleted. The `BASE_PATH` repo
variable is no longer used and can be deleted.

---
When nhecus.com loads, ask Claude to switch the repo links and docs to the new address.
Rules (`firestore.rules`, `storage.rules`) are still published by hand in the console, as before.
