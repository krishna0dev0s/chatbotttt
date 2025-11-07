# leetcode-gemini-solver

Next.js + Tailwind + Google Gen AI SDK example app.
This app accepts a LeetCode problem number or slug and asks Gemini for a solution and explanation.

## Setup
1. Copy `.env.example` to `.env.local` and fill `GEMINI_API_KEY`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run locally:
   ```bash
   npm run dev
   ```
4. Deploy to Vercel or other Node hosting. Ensure `GEMINI_API_KEY` is configured in environment variables.

## Notes
- This project uses the official Google Gen AI SDK (`@google/genai`) server-side.
- The API route sends the user's free-text query to Gemini. It does not fetch LeetCode statements automatically (per your choice).
- Monitor usage & costs for your Gemini API key.
