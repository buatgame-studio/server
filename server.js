// server.js (versi diperbarui)
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
const SECRET = "supersecret";
const PORT = process.env.PORT || 3000;

// ====== Middleware dasar ======
app.use(express.json());
app.use(cors({
  origin: [
    "https://bagas.buatgamestudio.com", // frontend kamu
    "http://localhost:5500",            // biar bisa testing lokal
    "http://127.0.0.1:5500"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true // opsional, aktifkan kalau pakai cookie atau auth header
}));

// ====== Data sementara (nanti ganti database) ======
const teachers = [];
let questions = [];
let videos = [];
let students = [];

// ====== Middleware autentikasi ======
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Token invalid" });
  }
}

// ====== REGISTER & LOGIN ======
app.post("/api/register-teacher", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({ error: "Lengkapi username dan password" });

    if (teachers.find(t => t.username === username))
      return res.status(400).json({ error: "Username sudah dipakai" });

    const hashed = await bcrypt.hash(password, 10);
    teachers.push({ username, password: hashed });
    console.log("🟢 Teacher registered:", username);
    res.json({ ok: true });
  } catch (err) {
    console.error("❌ Error register:", err);
    res.status(500).json({ error: "Server error saat register" });
  }
});

app.post("/api/login-teacher", async (req, res) => {
  const { username, password } = req.body;
  const teacher = teachers.find(t => t.username === username);
  if (!teacher) return res.status(400).json({ error: "User tidak ditemukan" });

  const match = await bcrypt.compare(password, teacher.password);
  if (!match) return res.status(400).json({ error: "Password salah" });

  const token = jwt.sign({ username }, SECRET, { expiresIn: "1h" });
  console.log("🟢 Login:", username);
  res.json({ ok: true, token });
});

// ====== QUESTIONS ======
app.get("/api/questions", (req, res) => res.json({ questions }));

app.post("/api/questions", auth, (req, res) => {
  const q = { id: Date.now().toString(), ...req.body };
  questions.push(q);
  res.json({ ok: true, question: q });
});

app.put("/api/questions/:id", auth, (req, res) => {
  const i = questions.findIndex(q => q.id === req.params.id);
  if (i === -1) return res.status(404).json({ error: "Soal tidak ditemukan" });
  questions[i] = { ...questions[i], ...req.body };
  res.json({ ok: true });
});

app.delete("/api/questions/:id", auth, (req, res) => {
  questions = questions.filter(q => q.id !== req.params.id);
  res.json({ ok: true });
});

// ====== VIDEOS ======
app.get("/api/videos", (req, res) => res.json({ videos }));

app.post("/api/videos", auth, (req, res) => {
  const v = { id: Date.now().toString(), ...req.body };
  videos.push(v);
  res.json({ ok: true, video: v });
});

app.delete("/api/videos/:id", auth, (req, res) => {
  videos = videos.filter(v => v.id !== req.params.id);
  res.json({ ok: true });
});

// ====== STUDENTS ======
app.get("/api/students", auth, (req, res) => res.json({ students }));

app.put("/api/students/:id", auth, (req, res) => {
  const s = students.find(st => st.playfabId === req.params.id);
  if (!s) return res.status(404).json({ error: "Murid tidak ditemukan" });
  s.displayName = req.body.displayName || s.displayName;
  res.json({ ok: true });
});

app.delete("/api/students/:id", auth, (req, res) => {
  students = students.filter(st => st.playfabId !== req.params.id);
  res.json({ ok: true });
});

// ====== Fallback: route tidak ditemukan ======
app.use("/api/*", (req, res) => {
  console.warn("⚠️  API route tidak ditemukan:", req.originalUrl);
  res.status(404).json({ error: "API endpoint tidak ditemukan" });
});

// ====== Jalankan server ======
app.listen(PORT, () => console.log(`✅ Server berjalan di port ${PORT}`));
