// /api/login-teacher.js

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "https://bagas.buatgamestudio.com");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { username, password } = req.body;
  global.teachers = global.teachers || [];

  const teacher = global.teachers.find(t => t.username === username && t.password === password);

  if (!teacher) {
    return res.status(401).json({ error: "Username atau password salah" });
  }

  // buat token dummy (belum JWT)
  const token = Buffer.from(`${username}:${Date.now()}`).toString("base64");
  return res.status(200).json({ ok: true, token });
}
