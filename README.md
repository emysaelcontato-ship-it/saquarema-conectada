<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1uYqqhlN9kneloJ87hTyyUUv7KcebZsd6

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `VITE_GROQ_API_KEY` in [.env.local](.env.local) to your Groq API key (free at console.groq.com/keys, see `.env.example`). The code also accepts the lowercase name `vite_groq_api_key` (as created in Vercel), with the uppercase name taking priority. The key is read server-side only, by the `api/chat.ts` function — it is never bundled into the browser JavaScript.
3. Run the app:
   `npm run dev`

## Deploy (Vercel)

Configure the `VITE_GROQ_API_KEY` environment variable in the Vercel project settings (Project Settings → Environment Variables). The lowercase name `vite_groq_api_key` also works (uppercase takes priority). Without it, the Saquá-IA assistant answers with the built-in local fallback (the Groq model `openai/gpt-oss-120b` is used when the key is set).
