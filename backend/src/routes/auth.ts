import { Router, type Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";
import { prisma } from "../db/prisma.js";
import { config } from "../config.js";
import { requireAuth } from "../middleware/auth.js";
import { HttpError, prismaCode } from "../lib/http.js";
import type { User } from "../generated/prisma/client.js";

const router = Router();

// Slows down password guessing and mass sign-ups (raise the limit if dev gets annoying)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many attempts. Try again in a few minutes." },
});

const cookieOpts = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: config.isProd,
  maxAge: 8 * 60 * 60 * 1000,
};

type UserWithEmployee = User & { employee: { fullName: string } | null };

const publicUser = (u: UserWithEmployee) => ({
  id: u.id,
  email: u.email,
  displayName: u.employee?.fullName ?? "Admin",
  role: u.role,
});

function startSession(res: Response, user: User) {
  const token = jwt.sign({ sub: String(user.id) }, config.jwtSecret, {
    expiresIn: "8h",
  });
  res.cookie("token", token, cookieOpts);
}

router.get("/employees", async (_req, res) => {
  const employees = await prisma.employee.findMany({
    where: { user: null, isActive: true },
    select: { id: true, fullName: true },
    orderBy: { fullName: "asc" },
  });
  res.json({ employees });
});

router.post("/register", authLimiter, async (req, res) => {
  const { employeeId, email, password } = req.body ?? {};
  if (typeof employeeId !== "string" || employeeId.trim().length === 0) {
    throw new HttpError(400, "Select your employee record");
  }
  if (
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    throw new HttpError(400, "A valid email is required");
  }
  if (
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 72
  ) {
    throw new HttpError(400, "Password must be 8-72 characters");
  }
  const employee = await prisma.employee.findUnique({
    where: { id: employeeId.trim() },
    select: { id: true, isActive: true, user: { select: { id: true } } },
  });
  if (!employee || !employee.isActive) {
    throw new HttpError(404, "Active employee record not found");
  }
  if (employee.user) {
    throw new HttpError(409, "This employee already has an account");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const user = await prisma.user.create({
      data: {
        email: email.trim().toLowerCase(),
        passwordHash,
        employeeId: employee.id,
      },
      include: { employee: { select: { fullName: true } } },
    });
    startSession(res, user);
    res.status(201).json({ user: publicUser(user) });
  } catch (err) {
    if (prismaCode(err) === "P2002")
      throw new HttpError(
        409,
        "Email is already registered or this employee already has an account",
      );
    throw err;
  }
});

router.post("/login", authLimiter, async (req, res) => {
  const { identifier, password } = req.body ?? {};
  if (
    typeof identifier !== "string" ||
    typeof password !== "string" ||
    !identifier ||
    !password
  ) {
    throw new HttpError(400, "Email and password required");
  }
  const id = identifier.trim().toLowerCase();
  const user = await prisma.user.findUnique({
    where: { email: id },
    include: { employee: { select: { fullName: true } } },
  });
  const ok =
    user &&
    user.isActive &&
    (await bcrypt.compare(password, user.passwordHash));
  if (!user || !ok) throw new HttpError(401, "Invalid credentials");

  startSession(res, user);
  res.json({ user: publicUser(user) });
});

router.post("/logout", (_req, res) => {
  res
    .clearCookie("token", { ...cookieOpts, maxAge: undefined })
    .json({ ok: true });
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.sub },
    include: { employee: { select: { fullName: true } } },
  });
  if (!user) throw new HttpError(401, "User not found");
  res.json({ user: publicUser(user) });
});

router.get("/profile", requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.sub },
    select: {
      id: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
      employee: {
        select: {
          id: true,
          fullName: true,
          phone: true,
          nic: true,
          notes: true,
          imgUrl: true,
          designation: { select: { id: true, name: true } },
        },
      },
    },
  });

  if (!user) throw new HttpError(401, "User not found");
  res.json({ user });
});

export default router;
