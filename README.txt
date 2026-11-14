PROPSATHI — CLOUD SYNC DEPLOYMENT | 24 OCT 2026
=================================================
Supabase project: PropSathi, ldoewpefndlektxwfccr (database ACTIVE_HEALTHY when checked)
Cloud schema: ps_projects, ps_listings, ps_enquiries, propsathi-cloud-media.
Schema has ALREADY been applied to the existing project. Do not run old schema.sql files; they conflict with existing tables.

Files:
  index.html & landing.html — existing public page plus synced listings and enquiry forms
  admin.html — secure Supabase cloud admin for projects, listings, and customer enquiries
  admin-cloud.js — admin authentication, uploads and management
  website-cloud.js — public property display and enquiry submission
  config.js — publishable client key (NOT a secret)

GO LIVE:
1. Verify GoDaddy account has file hosting (cPanel / hosting file manager). GoDaddy Airo Website Builder cannot import an HTML ZIP as a hosted file tree.
2. BACK UP the currently live website before upload.
3. Upload all files together to your website's document root (public_html when using cPanel); do not upload a nested folder.
4. Open /admin.html and sign in using a real, previously approved Supabase Auth administrator. Demo password 12345 does not work in cloud mode.
5. Create a PROJECT, upload shared media only once, and set project Published.
6. Create BUY / RENT / SELL listing(s), link the project and set each property Published. Unique prices/descriptions apply.
7. Verify the website displays those properties; Draft, Sold, Rented, Unpublished must remain off the public listing.
8. Submit a test website enquiry and confirm it appears in admin.html.
9. For older offline listings and photos: you MUST migrate/re-upload them; offline IndexedDB data is NOT automatically copied to Supabase.
10. Existing earlier Supabase properties/leads tables have been left unchanged; cloud sync operates on new ps_ tables to avoid overwriting historical data.

IMPORTANT:
- Upload media is subject to the cloud storage bucket limit (50 MB per file) and allowed media types.
- Project photos/videos are reused via a project ID, so three property listings do not store media 3 times.
- Public listings refresh every 60 seconds (and when visitors reload).
- This is not deployed to GoDaddy by ChatGPT. You must upload files using your GoDaddy hosting login.
- The source landing page also has old offline demo widgets; cloud form interception applies to hero, query, callback and modal forms when scripts load, but site-wide end-to-end testing is recommended.
- Never put a Supabase service_role or secret key into config.js.
- The public page uses a CDN for Supabase JavaScript; it needs internet access.
