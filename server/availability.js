const express = require("express");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const router = express.Router();

router.get("/", async (req, res) => {
  const start = new Date(req.query.startTime);
  const partySize = Number(req.query.partySize);

  if (isNaN(start) || !Number.isInteger(partySize) || partySize < 1) {
    return res.status(400).json({ error: "Valid startTime and partySize are required" });
  }
  if (start < new Date()) {
    return res.status(400).json({ error: "Time must be in the future" });
  }

  // each booking lasts 90 minutes
  const end = new Date(start.getTime() + 90 * 60 * 1000);

  const tables = await prisma.restaurantTable.findMany({
    where: {
      isActive: true,
      capacity: { gte: partySize },
      reservations: {
        none: {
          status: { in: ["BOOKED", "SEATED"] },
          startTime: { lt: end },
          endTime: { gt: start },
        },
      },
    },
    orderBy: { capacity: "asc" },
  });

  res.json(tables);
});

module.exports = router;