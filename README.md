# Mohamed Azil's portfolio

The site at [medazil.dev](https://medazil.dev), in English and French. React, TypeScript and Vite, with a Three.js assistant called Med.

## Run it

```
npm install
npm run dev
```

Copy `.env.example` to `.env` first if you want live AI answers and the contact form. Without a key, Med uses built-in answers.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site, including the chat function |
| `npm test` | Tests for the chat function and built-in answers |
| `npm run lint` | Lint |
| `npm run build` | Type-check and build to `dist/` |

## Where things are

- `src/locales/en.json` and `fr.json`: all text. Keep the same keys in both.
- `src/data/projects.ts`: project links, images, videos and video timestamps.
- `src/data/profile.ts`: email, phone, CV files, certifications.
- `api/chat.ts`: Med's server function and the facts Med may use. Update it when the site's facts change.

## Deploy

Vercel builds the site and serves `api/chat.ts` as a function. Set these there:

- `AI_API_KEY`: Gemini key. Never give it a `VITE_` prefix, which is for values visitors may see.
- `VITE_WEB3FORMS_ACCESS_KEY`: contact form key, public by design.
