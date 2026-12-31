# Santiago Arteche’s portfolio

[View the live portfolio](https://portfolioarteche.vercel.app/)

## Screenshots

| Desktop · Dark theme | Mobile · Light theme |
| --- | --- |
| [![Portfolio on desktop](docs/screenshots/desktop.jpg)](docs/screenshots/desktop.jpg) | [<img src="docs/screenshots/mobile.jpg" alt="Portfolio on mobile" width="160">](docs/screenshots/mobile.jpg) |

## Tech stack

The portfolio uses React, Vite and TypeScript in strict mode.

- React Router DOM
- Tailwind CSS
- Formik
- React Icons

## Run locally

```sh
git clone https://github.com/SantiagoArteche/portfolio-v3.git
cd portfolio-v3
npm ci
npm run dev
```

## Check and build

- `npm run typecheck` checks types without generating files.
- `npm run lint` runs ESLint on TypeScript and TSX files.
- `npm test` runs the React Testing Library suite with Vitest and jsdom.
- `npm run build` checks types and builds the production site in `dist/`.
- `npm run preview` serves the production build locally.

## Translations

The files in `src/languages` use flat `section_message` keys. Add each key to both
`es-AR-language.json` and `en-GB-language.json`, then call
`translate(language, "home_greeting")` with the current language from React context.
Run `npm run typecheck` to catch missing or unknown keys.

## Chat configuration

The browser sends a prompt to the Vercel Function at `/api/chat`. Set
`GEMINI_API_KEY` as a sensitive environment variable in Vercel for each
deployment environment that needs chat. Redeploy after changing it.
Revoke any key previously shipped as `VITE_API_KEY` and delete that variable.

For local chat development, set `GEMINI_API_KEY` in an ignored `.env.local`
and run `npx vercel dev` from the linked project. Vite alone serves the UI.
The public endpoint can consume Gemini quota. Configure provider quotas and
a Vercel Firewall rate limit for `/api/chat` before enabling public access.
