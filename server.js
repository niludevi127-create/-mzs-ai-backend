// MZS AI - Gemini FREE Backend - Final Version
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY';
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
app.get('/', (req, res) => res.send('MZS AI Gemini Backend Running ✅'));

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!GEMINI_API_KEY) return res.status(500).json({ error: 'GEMINI_API_KEY missing in Render Env' });
    if (!messages || !messages.length) return res.status(400).json({ error: 'messages empty hai' });

    // System prompt - MZS AI All-Rounder
    const system = "Tum MZS AI ho, ek All-Rounder Assistant. User jis language me likhe (Hindi, Hinglish, English, Bhojpuri, etc) usi language me jawab do. Short, clear, helpful jawab do. Coding me code + explanation do.";
    const prompt = system + "\n\n" + messages.map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n') + "\nAssistant:";

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`;
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 2000 }
      })
    });
    const data = await r.json();
    if (data.error) return res.status(500).json({ error: data.error.message });
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, jawab nahi mila. Dobara try karo.';
    res.json({ reply });
  } catch (e) {
    res.status(500).json({ error: 'Server error: ' + e.message });
  }
});

app.listen(PORT, () => console.log('MZS AI Gemini running on ' + PORT));
