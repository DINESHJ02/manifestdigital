# ManifestDigital Website (HTML + CSS + JavaScript)

## Enquiry form: email + dated Excel/Google Sheet
1. Create a Google Sheet named "ManifestDigital Enquiries" (use the Google account that should own the data).
2. In the Sheet: Extensions > Apps Script. Delete default code, paste `apps-script/Code.gs`, Save.
3. Run the `authorize` function once and allow permissions (Sheets + Gmail).
4. Deploy > New deployment > type Web app > Execute as: Me > Who has access: Anyone > Deploy. Copy the URL ending in /exec.
5. Paste it in `js/config.js` as FORM_URL. Also set WHATSAPP.
6. Test with a form submission: a row appears with date (IST) and an email arrives at manifestdigital25@gmail.com.
To get Excel: Sheet > File > Download > Microsoft Excel (.xlsx). After changing Code.gs, redeploy (Deploy > Manage deployments > edit > New version).

## Portfolio and blog
Edit `js/projects-data.js` and `js/blog-data.js` (instructions inside). Real, original content only.

## Before launch
- Replace `[placeholders]` in HTML (phone, address, GSTIN, grievance contact, pricing, founder). Search for `[`.
- Set your real domain in canonical tags, `sitemap.xml`, `robots.txt` (set to https://manifestdigital.netlify.app).
- Deploy the folder to Netlify / Vercel / Hostinger with HTTPS; add security headers (CSP, X-Content-Type-Options, Referrer-Policy).
- Legal pages are drafts: get lawyer review, verify current DPDP Act/Rules dates. The site is not "certified compliant".

## Limits and risks
Apps Script free quota is ~100 emails/day. Spam protection is honeypot + minimum fill time + 60s cooldown + server-side validation and duplicate check; add Cloudflare Turnstile for stronger protection. Form data is stored in your Google account: keep that account secured with 2-step verification. No Lighthouse or cross-browser test has been run.
