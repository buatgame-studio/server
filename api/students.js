// /api/students.js

export default async function handler(req, res) {
  // Header CORS
  res.setHeader("Access-Control-Allow-Origin", "https://bagas.buatgamestudio.com");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // Simpan data siswa di memory
  global.students = global.students || [];

  // ====== GET: Ambil semua siswa ======
  if (req.method === "GET") {
    return res.status(200).json({ students: global.students });
  }

  // ====== POST: Tambah siswa baru ======
  if (req.method === "POST") {
    const { playfabId, displayName, lastScore } = req.body;
    if (!playfabId) return res.status(400).json({ error: "playfabId wajib diisi" });

    global.students.push({ playfabId, displayName: displayName || "-", lastScore: lastScore || 0 });
    console.log("👨‍🎓 Siswa ditambahkan:", playfabId);
    return res.status(200).json({ ok: true });
  }

  // ====== PUT: Edit nama siswa ======
  if (req.method === "PUT") {
    const { playfabId } = req.query;
    const { displayName } = req.body;

    const student = global.students.find(s => s.playfabId === playfabId);
    if (!student) return res.status(404).json({ error: "Siswa tidak ditemukan" });

    student.displayName = displayName || student.displayName;
    return res.status(200).json({ ok: true, student });
  }

  // ====== DELETE: Hapus siswa ======
  if (req.method === "DELETE") {
    const { playfabId } = req.query;
    if (!playfabId) return res.status(400).json({ error: "playfabId wajib disertakan" });

    global.students = global.students.filter(s => s.playfabId !== playfabId);
    console.log("🗑️ Siswa dihapus:", playfabId);
    return res.status(200).json({ ok: true });
  }

  // ====== Jika method tidak didukung ======
  return res.status(405).json({ error: "Method tidak diizinkan" });
}
