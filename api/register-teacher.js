// /api/register-teacher.js
export default async function handler(req, res) {
  // === HEADER CORS ===
  res.setHeader("Access-Control-Allow-Origin", "https://bagas.buatgamestudio.com");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // === TANGANI PRE-FLIGHT ===
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // === TANGANI REQUEST NORMAL ===
  if (req.method !== "POST") {
    res.setHeader("Access-Control-Allow-Origin", "https://bagas.buatgamestudio.com");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { username, password } = req.body || {};

    if (!username || !password) {
      res.setHeader("Access-Control-Allow-Origin", "https://bagas.buatgamestudio.com");
      return res.status(400).json({ error: "Username dan password wajib diisi" });
    }

    global.teachers = global.teachers || [];

    if (global.teachers.some(t => t.username === username)) {
      res.setHeader("Access-Control-Allow-Origin", "https://bagas.buatgamestudio.com");
      return res.status(400).json({ error: "Username sudah terdaftar" });
    }

    global.teachers.push({ username, password });
    console.log("📚 Guru baru terdaftar:", username);

    res.setHeader("Access-Control-Allow-Origin", "https://bagas.buatgamestudio.com");
    return res.status(200).json({ ok: true, message: "Registrasi berhasil" });
  } catch (err) {
    console.error("❌ Error register:", err);
    res.setHeader("Access-Control-Allow-Origin", "https://bagas.buatgamestudio.com");
    return res.status(500).json({ error: "Terjadi kesalahan server" });
  }
}
