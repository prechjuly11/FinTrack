# Deployment guide (perform after local acceptance tests)

FinTrack has three parts:
- Supabase: PostgreSQL and authentication (already created).
- Express: a Node.js web service (e.g. Render).
- Vite/React: a static website (e.g. Cloudflare Pages).

These are suggested providers, not provisioned resources or a guarantee of their current free-plan terms. Verify available plans and limits before choosing. Do not enter payment information unless you choose to.

1. Push the new files to your existing GitHub repository after reviewing differences and confirming no environment secrets are staged.
2. Create a Node web service from the repository, root directory `backend`, build command `npm ci`, start command `npm start`. Set SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY (server only), and FRONTEND_URL to the exact deployed frontend origin. Allow the host to set PORT.
3. Test the backend's /api/v1/health URL.
4. Create static frontend deployment from the same repository, root `frontend`, build command `npm ci && npm run build`, output `dist`. Set VITE_API_URL to the backend origin (without trailing slash), VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY. Never use the secret key here. SPA hosting needs a fallback to index.html; public/_redirects is supplied for compatible hosts.
5. In Supabase Auth URL configuration set the Site URL to the final frontend origin. Allow exact reset-password and dashboard redirect URLs as used by authService.js. Review email delivery limits and configure SMTP if needed. Do not disable email confirmation for a public demo merely to avoid email setup.
6. Redeploy backend if the frontend URL changed. Test auth and all modules in the public demo. Use synthetic demo data only.
7. Review logs, dependency updates and database backups; document any limitations in your resume or README. Keep your secret key private and rotate it if exposed.

Git (PowerShell):

```powershell
git status
git diff
git add .
git diff --cached --stat
git status
git commit -m "feat: complete FinTrack version 1 feature implementation"
git push
```

Do not commit local .env files. If one was already tracked, ignoring it is insufficient; remove it from tracking and rotate exposed credentials as needed.
