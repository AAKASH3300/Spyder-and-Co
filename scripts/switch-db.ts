import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const target = process.argv[2];
if (target !== "postgresql" && target !== "sqlite") {
  console.error("Usage: tsx scripts/switch-db.ts <postgresql|sqlite>");
  process.exit(1);
}

const schemaPath = path.join(process.cwd(), "prisma", "schema.prisma");
const content = readFileSync(schemaPath, "utf8");
const updated = content.replace(
  /provider\s*=\s*"(sqlite|postgresql)"/,
  `provider = "${target}"`
);

writeFileSync(schemaPath, updated, "utf8");
console.log(`Updated prisma/schema.prisma datasource provider to "${target}".`);
