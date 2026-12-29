require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.restaurantTable.createMany({
    data: [
      { number: 1, capacity: 2, location: "Indoor" },
      { number: 2, capacity: 2, location: "Outdoor" },
      { number: 3, capacity: 4, location: "Indoor" },
      { number: 4, capacity: 4, location: "Outdoor" },
      { number: 5, capacity: 6, location: "Indoor" },
    ],
    skipDuplicates: true,
  });
  console.log("Tables added");
}

main().finally(() => prisma.$disconnect());