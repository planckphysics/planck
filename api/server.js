import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";

const User = mongoose.model("User", new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
}));

const app = express();
app.use(express.json(), cookieParser());

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  limit: 10,
  skipSuccessfulRequests: true, // solo cuentan los intentos fallidos
  message: { error: "Demasiados intentos. Espera 15 minutos." },
});

app.use(["/api/login", "/api/register"], authLimiter);

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};

function startSession(req, res, user) {
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  // iOS/Mac reciben el token; la web solo la cookie
  if (req.get("X-Client") === "native") return res.json({ token, email: user.email });
  res.cookie("token", token, { ...cookieOptions, maxAge: 7 * 864e5 });
  res.json({ email: user.email });
}

app.post("/api/register", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string" || password.length < 8)
    return res.status(400).json({ error: "Correo o contraseña inválidos (mínimo 8 caracteres)" });
  if (await User.exists({ email: email.toLowerCase().trim() }))
    return res.status(409).json({ error: "El correo ya está registrado" });
  const user = await User.create({ email, password: await bcrypt.hash(password, 12) });
  startSession(req, res, user);
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string")
    return res.status(400).json({ error: "Datos inválidos" });
  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ error: "Credenciales incorrectas" });
  startSession(req, res, user);
});

app.get("/api/me", async (req, res) => {
  const token = req.cookies.token ?? req.get("Authorization")?.replace("Bearer ", "");
  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(id);
    if (!user) return res.sendStatus(401);
    res.json({ email: user.email });
  } catch {
    res.sendStatus(401);
  }
});

app.post("/api/logout", (req, res) => {
  res.clearCookie("token", cookieOptions).sendStatus(204);
});

await mongoose.connect(process.env.MONGO_URI);
app.listen(3000, () => console.log("API en http://localhost:3000"));