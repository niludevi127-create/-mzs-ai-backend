const 【entity-express¦canonical_name=express】 = require('【entity-express¦canonical_name=express】');
const cors = require('cors');
require('dotenv').config();
const app = 【entity-express¦canonical_name=express】();
app.use(cors());
app.use(【entity-express¦canonical_name=express】.json());
const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const MODEL = 'gemini-2.0-flash';
app.get('/', (req, res) => res.send('MZS AI Gemini Backend Running'));
app.post('/api/chat', async (req, res) => {
  try {
    const messages = req.body.messages;
    const prompt = messages.map(m => m.content).join('\n');
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent?key=' + GEMINI_API_KEY;
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await r.json();
    if (data.error) return res.json({ reply: 'Error: ' + data.error.message });
    res.json({ reply: data.candidates[0].content.parts[0].text });
  } catch (e) {
    res.json({ reply: 'Error: ' + e.message });
  }
});
app.listen(PORT, () => console.log('Running on ' + PORT));

