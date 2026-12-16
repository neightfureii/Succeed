import { Router } from "express";
import { prisma } from "../db/prisma.js";

const router = Router();

router.get("/", async (_req, res) => {
  const employees = await prisma.employee.findMany({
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

export default router;
