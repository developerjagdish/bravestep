# BraveStep

A React and Capacitor prototype with short social challenges, a breathing timer, experience points and a progress view. The built-in activities work without an AI account.

## Try a quest

Use Node.js 22. From the project folder run the following commands.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Open the local URL. Choose a quest, mark it complete and check the updated XP and quest history. Open the breathing exercise to try the timer.

## Optional local coach

To enable the development coach, add a server-only `GEMINI_API_KEY` in the local environment or an ignored `.env.local` and restart Vite. Set `GEMINI_MODEL` to override the model. Requests send the message and up to eight recent turns to Gemini. Avoid entering private information.

The development handler accepts local same-origin requests only. The browser and Android bundles have no Gemini key. Static previews and Android builds use fallback activities unless an authenticated backend is deployed at the same-origin coach route. The prototype does not provide medical care.

## Check the handler

Run `node --test tests/coach.test.mjs` to exercise input checks, missing configuration and chat with a simulated model. Run `npm run build` for the static web bundle.
