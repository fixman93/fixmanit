#!/usr/bin/env node
/**
 * Secure initial admin setup. Creates (or promotes / resets) an admin account.
 * There is intentionally no web-based registration.
 *
 * Usage:
 *   npm run admin:create                 # interactive prompts (password hidden)
 *   ADMIN_EMAIL=… ADMIN_NAME=… ADMIN_PASSWORD=… npm run admin:create   # non-interactive (CI)
 *
 * Requires MONGODB_URI (read from .env.local automatically, or from the environment).
 */
import { createInterface } from "node:readline/promises";
import { stdin, stdout, exit } from "node:process";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("✖ MONGODB_URI is not set. Add it to .env.local or export it.");
  exit(1);
}

async function ask(question, { hidden = false } = {}) {
  const rl = createInterface({ input: stdin, output: stdout, terminal: true });
  if (hidden) {
    // Mask typed characters.
    rl._writeToOutput = (s) => rl.output.write(s.includes(question) ? s : "*");
  }
  const answer = await rl.question(question);
  rl.close();
  if (hidden) stdout.write("\n");
  return answer.trim();
}

const email = (process.env.ADMIN_EMAIL || (await ask("Admin email: "))).toLowerCase();
const name = process.env.ADMIN_NAME || (await ask("Display name: "));
let password = process.env.ADMIN_PASSWORD;
if (!password) {
  password = await ask("Password (min 12 chars, letters + number): ", { hidden: true });
  const confirm = await ask("Confirm password: ", { hidden: true });
  if (password !== confirm) {
    console.error("✖ Passwords do not match.");
    exit(1);
  }
}

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("✖ Invalid email.");
  exit(1);
}
if (!name || name.length < 2) {
  console.error("✖ Name is required.");
  exit(1);
}
if (password.length < 12 || !/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
  console.error("✖ Password must have at least 12 characters, including letters and a number.");
  exit(1);
}

await mongoose.connect(uri, {
  dbName: process.env.MONGODB_DB || "fixmanit",
  serverSelectionTimeoutMS: 10000,
});
const users = mongoose.connection.collection("adminusers");
await users.createIndex({ email: 1 }, { unique: true });
await users.createIndex({ slug: 1 }, { unique: true });

const baseSlug =
  name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "admin";
let slug = baseSlug;
for (let i = 2; await users.findOne({ slug, email: { $ne: email } }); i++)
  slug = `${baseSlug}-${i}`;

const passwordHash = await bcrypt.hash(password, 12);
const now = new Date();
const existing = await users.findOne({ email });
if (existing) {
  await users.updateOne(
    { _id: existing._id },
    {
      $set: {
        name,
        passwordHash,
        role: "admin",
        active: true,
        failedLoginCount: 0,
        updatedAt: now,
      },
      $unset: { lockedUntil: 1 },
      $inc: { sessionVersion: 1 },
    },
  );
  console.log(`✔ Existing user ${email} promoted to admin and password reset.`);
} else {
  await users.insertOne({
    email,
    name,
    passwordHash,
    role: "admin",
    slug,
    jobTitle: "",
    bio: "",
    avatarUrl: "",
    linkedinUrl: "",
    active: true,
    sessionVersion: 1,
    failedLoginCount: 0,
    createdAt: now,
    updatedAt: now,
  });
  console.log(`✔ Admin ${email} created. Sign in at /admin/login`);
}
await mongoose.disconnect();
