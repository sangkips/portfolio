First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Editing content

All site content (profile, services, projects, experience, skills) lives in `content/*.json`
and is edited through the Keystatic admin UI — no code changes needed.

- **Locally:** `npm run dev`, open http://localhost:3000/keystatic, edit, save. Changes are written to `content/`; commit and push.
- **From anywhere (after GitHub setup below):** open `https://<your-site>/keystatic`, sign in with GitHub, edit, save. Keystatic commits to `main` and Vercel redeploys.
- **Quick fallback:** edit `content/*.json` directly on github.com.

The downloadable CV (`/cv.pdf`, the "Download CV" button) is generated at build time from `content/profile.json`, `content/experience.json` and `content/cv.json` (summary, core skills, CV projects). Edit the "CV (PDF download)" section in Keystatic to change it.

### One-time GitHub setup

1. Locally, create `.env` containing `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG=placeholder` (this switches Keystatic to GitHub mode), run `npm run dev`, open http://localhost:3000/keystatic/setup, and follow the prompts to create the GitHub App. Keystatic appends the real values to `.env`; then delete the `placeholder` line and restart `npm run dev`.
2. In the GitHub App settings, add the callback URL `https://<your-site>/api/keystatic/github/oauth/callback`, and install the app on the `portfolio` repo.
3. Copy the four `KEYSTATIC_*` / `NEXT_PUBLIC_KEYSTATIC_*` values from `.env` into Vercel → Project → Settings → Environment Variables, then redeploy.

Until step 3 is done, `/keystatic` returns 404 on the live site.
