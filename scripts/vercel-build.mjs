import { execSync } from "node:child_process";

function run(cmd) {
  console.log(`> ${cmd}`);
  execSync(cmd, { stdio: "inherit" });
}

run("npx prisma generate");

const dbUrl = process.env.DATABASE_URL || "";
if (dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://")) {
  console.log("PostgreSQL DATABASE_URL detected — syncing schema and seeding...");
  run("npx prisma db push");
  run("npx tsx prisma/seed.ts");
} else {
  console.log("Non-PostgreSQL DATABASE_URL — skipping remote schema push.");
}

run("npx next build");
