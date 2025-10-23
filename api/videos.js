// /api/videos.js

export default async function handler(req, res) {
  // Izinkan CORS agar frontend bisa akses API ini
  res.setHeader("Access-Control-Allow-Origin", "https://bagas.buatgamestudio.com");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // Simpan data video di memory (sementara)
  global.videos = global.videos || [];

  // ====== GET: ambil semua video ======
  if (req.method === "GET") {
    return res.status(200).json({ videos: global.videos });
  }

  // ====== POST: tambah video baru ======
  if (req.method === "POST") {
    try {
      const { title, url } = req.body;
      if (!title || !url) {
        return res.status(400).json({ error: "Judul dan URL wajib diisi" });
      }

      const id = Math.random().toString(36).substr(2, 9);
      global.videos.push({ id, title, url });
      console.log("🎞️ Video baru ditambahkan:", title);

      return res.status(200).json({ ok: true, id });
    } catch (err) {
      console.error("❌ Error tambah video:", err);
      return res.status(500).json({ error: "Gagal menambah video" });
    }
  }

  // ====== DELETE: hapus video ======
  if (req.method === "DELETE") {
    const { id } = req.query;
    if (!id) return res.status(400).json({ error: "ID video wajib disertakan" });

    global.videos = global.videos.filter(v => v.id !== id);
    console.log("🗑️ Video dihapus:", id);
    return res.status(200).json({ ok: true });
  }

  // ====== Method lain tidak diizinkan ======
  return res.status(405).json({ error: "Method tidak diizinkan" });
}
