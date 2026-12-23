import { randomInt, randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Router } from "express";
import bcrypt from "bcryptjs";
import rateLimit from "express-rate-limit";
import nodemailer from "nodemailer";
import { requireAuth } from "../middleware/require-auth.js";

const router = Router();
const usersFile = resolve(dirname(fileURLToPath(import.meta.url)), "../../data/users.json");
const passwordRounds = 12;
const codeLifetime = 10 * 60 * 1000;
const pendingSignups = new Map();
const pendingPasswordResets = new Map();
const signupLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: "draft-7", legacyHeaders: false });
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: "draft-7", legacyHeaders: false });
const verifyLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: "draft-7", legacyHeaders: false });
const resetLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: "draft-7", legacyHeaders: false });

function normalizedEmail(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}
function validEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validPassword(password) {
  return typeof password === "string" && password.length >= 12 && Buffer.byteLength(password, "utf8") <= 72;
}
async function readUsers() {
  try {
    return JSON.parse(await readFile(usersFile, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}
async function writeUsers(users) {
  await mkdir(dirname(usersFile), { recursive: true });
  await writeFile(usersFile, `${JSON.stringify(users, null, 2)}\n`, "utf8");
}
function publicUser(user) {
  return { id: user.id, email: user.email };
}
async function sendEmailCode(email, code, subject, purpose) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  });
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: email,
    subject,
    text: `Your PadhaiHub ${purpose} code is ${code}. It expires in 10 minutes.`, 
  });
}
function startSession(req, user) {
  req.session.userId = user.id;
  req.session.email = user.email;
}

router.post("/register", signupLimiter, async (req, res, next) => {
  const email = normalizedEmail(req.body?.email);
  const password = req.body?.password;
  if (!validEmail(email)) return res.status(400).json({ error: "Enter a valid email address." });
  if (!validPassword(password)) return res.status(400).json({ error: "Password must be at least 12 characters and no more than 72 bytes." });
  try {
    if ((await readUsers()).some((user) => user.email === email)) {
      return res.status(409).json({ error: "An account with that email already exists." });
    }
    const code = String(randomInt(100000, 1000000));
    const passwordHash = await bcrypt.hash(password, passwordRounds);
    await sendEmailCode(email, code, "Verify your PadhaiHub account", "verification");
    pendingSignups.set(email, { passwordHash, code, expiresAt: Date.now() + codeLifetime });
    return res.status(200).json({ message: "Verification code sent to your email." });
  } catch (error) {
    return next(error);
  }
});

router.post("/verify-registration", verifyLimiter, async (req, res, next) => {
  const email = normalizedEmail(req.body?.email);
  const code = typeof req.body?.code === "string" ? req.body.code.trim() : "";
  if (!validEmail(email) || !/^\d{6}$/.test(code)) {
    return res.status(400).json({ error: "Enter the email and six digit verification code." });
  }
  try {
    const pending = pendingSignups.get(email);
    if (!pending || pending.expiresAt < Date.now() || pending.code !== code) {
      if (pending?.expiresAt < Date.now()) pendingSignups.delete(email);
      return res.status(400).json({ error: "Verification code is invalid or expired." });
    }
    const users = await readUsers();
    if (users.some((user) => user.email === email)) {
      pendingSignups.delete(email);
      return res.status(409).json({ error: "An account with that email already exists." });
    }
    const user = { id: randomUUID(), email, passwordHash: pending.passwordHash };
    users.push(user);
    await writeUsers(users);
    pendingSignups.delete(email);
    startSession(req, user);
    return res.status(201).json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.post("/forgot-password", resetLimiter, async (req, res, next) => {
  const email = normalizedEmail(req.body?.email);
  if (!validEmail(email)) return res.status(400).json({ error: "Enter a valid email address." });
  try {
    const userExists = (await readUsers()).some((user) => user.email === email);
    if (userExists) {
      const code = String(randomInt(100000, 1000000));
      await sendEmailCode(email, code, "Reset your PadhaiHub password", "password reset");
      pendingPasswordResets.set(email, { code, expiresAt: Date.now() + codeLifetime });
    }
    return res.status(202).json({ message: "If an account exists, a reset code has been sent." });
  } catch (error) {
    return next(error);
  }
});

router.post("/reset-password", resetLimiter, async (req, res, next) => {
  const email = normalizedEmail(req.body?.email);
  const code = typeof req.body?.code === "string" ? req.body.code.trim() : "";
  const password = req.body?.password;
  if (!validEmail(email) || !/^\d{6}$/.test(code)) return res.status(400).json({ error: "Enter a valid email and six digit code." });
  if (!validPassword(password)) return res.status(400).json({ error: "Password must be at least 12 characters and no more than 72 bytes." });
  try {
    const pending = pendingPasswordResets.get(email);
    if (!pending || pending.expiresAt < Date.now() || pending.code !== code) {
      if (pending?.expiresAt < Date.now()) pendingPasswordResets.delete(email);
      return res.status(400).json({ error: "Reset code is invalid or expired." });
    }
    const users = await readUsers();
    const user = users.find((entry) => entry.email === email);
    if (!user) {
      pendingPasswordResets.delete(email);
      return res.status(400).json({ error: "Reset code is invalid or expired." });
    }
    user.passwordHash = await bcrypt.hash(password, passwordRounds);
    await writeUsers(users);
    pendingPasswordResets.delete(email);
    return res.json({ message: "Password reset successfully. Please sign in." });
  } catch (error) {
    return next(error);
  }
});
router.post("/login", loginLimiter, async (req, res, next) => {
  const email = normalizedEmail(req.body?.email);
  const password = req.body?.password;
  if (!validEmail(email) || typeof password !== "string" || !password || Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({ error: "Enter a valid email and password." });
  }
  try {
    const user = (await readUsers()).find((entry) => entry.email === email);
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid email or password." });
    }
    startSession(req, user);
    req.session.cookie.maxAge = req.body.rememberMe === true ? 7 * 86400000 : 86400000;
    return res.json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = (await readUsers()).find((entry) => entry.id === req.session.userId);
    if (!user) return res.status(401).json({ error: "Authentication required." });
    return res.json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
});
router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("padhaihub.sid");
    return res.status(204).end();
  });
});
export default router;



