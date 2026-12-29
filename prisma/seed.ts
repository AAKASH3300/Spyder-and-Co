import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  DEFAULT_CATALOG_ITEMS,
  DEFAULT_PROJECTS,
  DEFAULT_SITE_SETTINGS,
} from "../src/lib/default-data";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.ADMIN_SEED_EMAIL ?? "admin@spyderco.in")
    .trim()
    .toLowerCase();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD ?? "SpyderAdmin@2026";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Spyder Admin",
      passwordHash,
      role: "ADMIN",
    },
  });

  for (const item of DEFAULT_CATALOG_ITEMS) {
    await prisma.catalogItem.upsert({
      where: { slug: item.slug },
      update: {},
      create: item,
    });
  }

  for (const [key, value] of Object.entries(DEFAULT_SITE_SETTINGS)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }

  // Replace the placeholder numbers shipped earlier; admin edits are kept
  for (const [key, placeholder] of [
    ["phone", "+91 98765 43210"],
    ["whatsapp", "919876543210"],
  ]) {
    await prisma.siteSetting.updateMany({
      where: { key, value: placeholder },
      data: { value: DEFAULT_SITE_SETTINGS[key] },
    });
  }

  // Swap the old line drawings for vehicle photos; uploaded photos are kept
  for (const item of DEFAULT_CATALOG_ITEMS) {
    if (!item.imageUrl?.startsWith("/images/fleet/")) continue;
    await prisma.catalogItem.updateMany({
      where: {
        slug: item.slug,
        OR: [{ imageUrl: null }, { imageUrl: { endsWith: ".svg" } }],
      },
      data: { imageUrl: item.imageUrl },
    });
  }

  for (const project of DEFAULT_PROJECTS) {
    await prisma.projectCaseStudy.upsert({
      where: { slug: project.slug },
      update: {},
      create: project,
    });
  }

  const enquiryCount = await prisma.enquiry.count();
  if (enquiryCount === 0) {
    await prisma.enquiry.createMany({
      data: [
        {
          name: "Karthik Subramanian",
          phone: "+91 94432 11223",
          email: "karthik@builders.in",
          company: "Sri Murugan Constructions",
          division: "CRUSHER",
          itemName: "M-Sand (Manufactured Sand)",
          quantity: "12 Units",
          location: "Pollachi",
          message:
            "Need 12 units of M-Sand and 8 units of 20mm chips delivered over 3 days.",
          estimatedTotal: 50400,
          status: "NEW",
        },
        {
          name: "Praveen Kumar",
          phone: "+91 98422 77889",
          company: "Apex Infra",
          division: "EXCAVATOR",
          itemName: "Hitachi ZAXIS 210 Excavator",
          quantity: "15 Days Shift",
          location: "Dharapuram",
          message:
            "Looking for Hitachi 210 excavator with rock breaker for 2 weeks.",
          status: "CONTACTED",
        },
        {
          name: "Divya Krishnan",
          phone: "+91 97890 55441",
          email: "divya.k@mail.com",
          division: "BUS",
          itemName: "Spyderzlink AC Sleeper — Udumalpet → Chennai",
          quantity: "4 Seats",
          location: "Udumalpet to Kilambakkam",
          message:
            "Enquiring about 4 lower sleeper berths for Friday night departure.",
          estimatedTotal: 4600,
          status: "NEW",
        },
      ],
    });
  }

  console.log("Seeded Spyder & Co database successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
