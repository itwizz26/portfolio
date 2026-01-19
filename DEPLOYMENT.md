```markdown
Cloudflare Pages — Deploy instructions

1. Push this repository to GitHub (or any supported Git hosting).

2. On Cloudflare Pages:
   - Create a new project -> Connect to GitHub repo.
   - Framework preset: None (or select 'Next.js' if you prefer).
   - Build command:
     npm run build && npm run export
   - Build output directory:
     out

3. Environment
   - This is a static export — no server environment required.
   - If you add serverless features later (Forms, Functions), configure Pages Functions separately.

4. Notes
   - For incremental updates, commit and push; Pages will build and publish automatically.
   - If using custom domain, attach it in Cloudflare Pages UI and configure DNS.

Optional: serve locally the exported `out/` folder:
npx serve out
```