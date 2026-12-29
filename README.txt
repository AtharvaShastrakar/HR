Staffix — unpublished review build

Open preview/index.html or the separate standalone preview in a modern browser. The photographs and scripts are bundled. Fraunces and Figtree use Google Fonts and require internet access.

The assessment, demo, hiring brief, company profile, calendar reminders and application previews work locally. No request is sent by the preview. Demo jobs and example projects are fictional. The founder image is an AI-assisted adaptation of the supplied photo. Review it before release. Replace preview/founder.jpg with an approved JPEG if needed.

Optional live configuration after approval
• Review privacy copy, imagery, jobs, sector examples and company information.
• In preview/features.js set the approved openings as [title, city, description] arrays, the WhatsApp Business number in international digits, the public booking URL of your scheduling provider and company LinkedIn URL. Set preview to false only when ready. Calendar availability is managed by the booking provider.
• With Node 22+ install nodemailer via npm install nodemailer. Configure SMTP_URL, STAFFIX_FROM, STAFFIX_TO, SITE_ORIGIN (exact HTTPS origin without trailing slash) and ENABLE_DELIVERY=yes on the server only. Never include credentials in client files. Run node server.mjs behind an HTTPS reverse proxy with abuse protection, appropriate request limits and attachment scanning. Bind the proxy to the loopback service on PORT (default 8080).
• Test with authorised addresses before public use. File extension and header validation are basic format checks, not malware scanning. The app sends data by email and has no persistent account database.
