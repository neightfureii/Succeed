import { Router } from "express";
import { prisma } from "../db/prisma.js";

const router = Router();

router.get("/", async (_req, res) => {
  const employees = await prisma.employee.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json({ employees });
});

router.post("/", async (req, res) => {
  const { fullName, phone, nic, notes, imgPublicId, imgUrl, designationId } =
    req.body ?? {};

  try {
    const employee = await prisma.employee.create({
      data: {
        fullName: fullName,
        phone: phone,
        nic: nic,
        notes: notes,
        imgPublicId: imgPublicId,
        imgUrl: imgUrl,
        designationId: designationId,
      },
    });
    res.status(201).json({ employee: employee });
  } catch (err) {
    throw err;
  }
});

export default router;
