# Deployment fixes (404 on Vercel/Render)

## Frontend (Vercel)
- Root Directory: `Frontend`, Build: `npm run build`, Output: `dist`
- `Frontend/vercel.json` rewrites all paths to `index.html` (fixes 404 on refresh / direct links like /login, /interview/:id).
- `sass` added to Frontend devDependencies (run `npm install` in Frontend and commit package-lock.json).
- Optional env var: `VITE_API_URL=https://<your-backend>.onrender.com` (no trailing slash).

## Backend (Render)
- Root Directory: `Backend`, Build: `npm install`, Start: `npm start`
- Env vars: `MONGO_URI`, `JWT_SECRET`, `GOOGLE_GENAI_API_KEY`, `NODE_ENV=production`, optional `FRONTEND_URL`.
- Server now listens on `process.env.PORT`, trusts the proxy (secure cross-site cookies), and removed the startup test AI call.
- Puppeteer needs Chrome on Render; add build command: `npm install && npx puppeteer browsers install chrome`.
