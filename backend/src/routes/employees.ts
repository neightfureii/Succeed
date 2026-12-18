import { Router } from "express";
import { createHash } from "node:crypto";
import { prisma } from "../db/prisma.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { HttpError, idParam, optText, prismaCode } from "../lib/http.js";

const router = Router();
const employeeImageFolder = "succeed/employees";

router.get("/", async (_req, res) => {
  const employees = await prisma.employee.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
    include: { designation: true },
  });
  res.json({ employees });
});

router.get("/designations", async (_req, res) => {
  const designations = await prisma.designation.findMany({
    orderBy: { name: "asc" },
  });
  res.json({ designations });
});

router.post("/photo-signature", requireAuth, requireRole("admin"), (_req, res) => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    throw new HttpError(503, "Cloudinary upload is not configured");
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHash("sha1")
    .update(`folder=${employeeImageFolder}&timestamp=${timestamp}${apiSecret}`)
    .digest("hex");

  res.json({ cloudName, apiKey, timestamp, folder: employeeImageFolder, signature });
});

router.post("/", async (req, res) => {
  const {
    fullName,
    phone,
    nic,
    notes,
    imgPublicId,
    imgUrl,
    designationId,
    designationName,
  } = req.body ?? {};

  try {
    const normalizedDesignationName =
      typeof designationName === "string" ? designationName.trim() : "";
    const designation = normalizedDesignationName
      ? await prisma.designation.upsert({
          where: { name: normalizedDesignationName },
          create: { name: normalizedDesignationName },
          update: {},
        })
      : null;
    const employee = await prisma.employee.create({
      data: {
        fullName: fullName,
        phone: phone,
        nic: nic,
        notes: notes,
        imgPublicId: imgPublicId,
        imgUrl: imgUrl,
        designationId: designation?.id ?? designationId ?? null,
      },
      include: { designation: true },
    });
    res.status(201).json({ employee: employee });
  } catch (err) {
    throw err;
  }
});

router.patch("/:id/photo", requireAuth, requireRole("admin"), async (req, res) => {
  const id = idParam(req.params.id);
  const { imgPublicId, imgUrl } = req.body ?? {};
  if (typeof imgPublicId !== "string" || typeof imgUrl !== "string") {
    throw new HttpError(400, "A Cloudinary image ID and URL are required");
  }

  const employee = await prisma.employee.update({
    where: { id },
    data: { imgPublicId, imgUrl },
    include: { designation: true },
  });
  res.json({ employee });
});

router.patch("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const id = idParam(req.params.id);
  const { fullName, phone, designationId, designationName } = req.body ?? {};
  if (typeof fullName !== "string" || !fullName.trim()) {
    throw new HttpError(400, "Full name is required");
  }
  if (typeof phone !== "string" || !phone.trim()) {
    throw new HttpError(400, "Phone number is required");
  }

  const normalizedDesignationName =
    typeof designationName === "string" ? designationName.trim() : "";
  if (
    designationId !== undefined &&
    designationId !== null &&
    typeof designationId !== "string"
  ) {
    throw new HttpError(400, "Invalid designation");
  }

  try {
    const designation = normalizedDesignationName
      ? await prisma.designation.upsert({
          where: { name: normalizedDesignationName },
          create: { name: normalizedDesignationName },
          update: {},
        })
      : null;
    const employee = await prisma.employee.update({
      where: { id },
      data: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        nic: optText(req.body?.nic, "NIC", 32),
        notes: optText(req.body?.notes, "Notes", 2000),
        designationId:
          designation?.id ??
          (designationId === "other" ? null : designationId ?? null),
      },
      include: { designation: true },
    });
    res.json({ employee });
  } catch (error) {
    if (prismaCode(error) === "P2002") {
      throw new HttpError(409, "That phone number or NIC is already in use");
    }
    if (prismaCode(error) === "P2025") {
      throw new HttpError(404, "Employee not found");
    }
    throw error;
  }
});

router.delete("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const id = idParam(req.params.id);
  try {
    const employee = await prisma.$transaction(async (transaction) => {
      const updatedEmployee = await transaction.employee.update({
        where: { id },
        data: { isActive: false },
        select: { id: true, isActive: true },
      });
      await transaction.user.updateMany({
        where: { employeeId: id },
        data: { isActive: false },
      });
      return updatedEmployee;
    });
    res.json({ employee });
  } catch (error) {
    if (prismaCode(error) === "P2025") {
      throw new HttpError(404, "Employee not found");
    }
    throw error;
  }
});

export default router;
