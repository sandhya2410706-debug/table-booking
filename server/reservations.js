const express = require("express");
const { PrismaClient } = require("@prisma/client");
const requireAuth = require("./requireAuth");

const prisma = new PrismaClient();
const router = express.Router();

router.post("/", requireAuth, async (req, res) => {
  const { startTime, partySize } = req.body || {};
  const start = new Date(startTime);
  const size = Number(partySize);

  if (!startTime || isNaN(start) || start < new Date() || !Number.isInteger(size) || size < 1) {
    return res.status(400).json({ error: "A future startTime and a valid partySize are required" });
  }

  const end = new Date(start.getTime() + 90 * 60 * 1000);

  // tables big enough, smallest first
  const tables = await prisma.restaurantTable.findMany({
    where: { isActive: true, capacity: { gte: size } },
    orderBy: { capacity: "asc" },
  });

  for (const table of tables) {
    try {
      const reservation = await prisma.reservation.create({
        data: {
          userId: req.user.id,
          tableId: table.id,
          partySize: size,
          startTime: start,
          endTime: end,
        },
      });
      return res.status(201).json(reservation);
    } catch (error) {
      // table already taken: try the next one
      if (!error.message.includes("no_double_booking")) throw error;
    }
  }

  res.status(409).json({ error: "No table is free at that time" });
});

// my bookings
router.get("/mine", requireAuth, async (req, res) => {
  const reservations = await prisma.reservation.findMany({
    where: { userId: req.user.id },
    include: { table: true },
    orderBy: { startTime: "asc" },
  });
  res.json(reservations);
});

// cancel my booking
router.patch("/:id/cancel", requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Invalid booking id" });
  }

  const result = await prisma.reservation.updateMany({
    where: { id, userId: req.user.id, status: "BOOKED" },
    data: { status: "CANCELLED" },
  });

  if (result.count === 0) {
    return res.status(404).json({ error: "No active booking found" });
  }
  res.json({ message: "Booking cancelled" });
});

module.exports = router;