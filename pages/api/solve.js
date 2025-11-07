/**
 * Server-side API route that uses the official Google Gen AI SDK (@google/genai).
 * Expects GEMINI_API_KEY in process.env (use .env.local for local dev).
 *
 * Note: This route sends the user's query (problem number/slug) to Gemini and asks
 * for a clear solution + explanation. Option 1 per user request (no automated LeetCode fetch).
 */

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST allowed' });
  const { query, language } = req.body ?? {}
  if (!query) return res.status(400).json({ error: 'Missing query' });

  const prompt = [
    "You are an expert algorithm engineer.",
    `User requested LeetCode problem: ${query}`,
    `Preferred language: ${language || 'javascript'}.`,
    "Provide:",
    "1) Short approach summary",
    "2) Correct, well-formatted code in a fenced code block in the requested language",
    "3) Step-by-step explanation",
    "4) Time and space complexity",
    "5) One worked example",
    "",
    "If the exact problem statement is ambiguous, state reasonable assumptions before presenting the solution."
  ].join('\n')

  try {
    const response = await client.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-1.0',
      contents: prompt,
      // adjust parameters as desired
      maxOutputTokens: 1500,
      temperature: 0.0
    })

    // response.text is common in SDK outputs; adapt if your SDK returns another shape
    const answer = response?.text ?? JSON.stringify(response)
    return res.status(200).json({ promptUsed: prompt, answer })
  } catch (err) {
    console.error('Gemini error', err)
    return res.status(500).json({ error: 'Gemini API error', details: String(err) })
  }
}
