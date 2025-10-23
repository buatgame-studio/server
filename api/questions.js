// /api/questions.js

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "https://bagas.buatgamestudio.com");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.status(200).end();

  global.questions = global.questions || [];

  if (req.method === "GET") {
    return res.status(200).json({ questions: global.questions });
  }

  if (req.method === "POST") {
    const { text, imageUrl, choices, correctIndex } = req.body;
    const id = Math.random().toString(36).substr(2, 9);
    global.questions.push({ id, text, imageUrl, choices, correctIndex });
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
