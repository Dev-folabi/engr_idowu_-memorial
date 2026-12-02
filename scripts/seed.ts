/**
 * Loads the family's tributes into MongoDB and creates the first admin.
 * Safe to run more than once. Admin edits are preserved.
 *
 *   npm run seed
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { TRIBUTES_SEED } from "../src/content/tributes.seed";
import { Tribute } from "../src/lib/models/Tribute";
import { User } from "../src/lib/models/User";
import { Session } from "../src/lib/models/Session";
import { RateLimit } from "../src/lib/models/RateLimit";
import { Candle } from "../src/lib/models/Candle";

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set. Copy .env.example to .env.local first.");
  await mongoose.connect(uri);
  console.log("Connected to MongoDB.");

  await Promise.all([Tribute.syncIndexes(), User.syncIndexes(), Session.syncIndexes(), RateLimit.syncIndexes(), Candle.syncIndexes()]);

  let created = 0, updated = 0;
  for (const [i, t] of TRIBUTES_SEED.entries()) {
    const fields = {
      category: t.cat,
      subgroup: t.sub ?? "",
      name: t.name,
      sign: t.sign,
      signPrefix: t.signPrefix,
      role: t.role,
      title: t.title,
      subtitle: t.subtitle,
      paragraphs: t.paras,
      source: "seed",
      order: i,
      consent: true,
    };
    const now = new Date();
    const res = await Tribute.updateOne(
      { slug: t.id },
      { $setOnInsert: { ...fields, status: "approved", holds: 0, createdAt: now, updatedAt: now } },
      { upsert: true, timestamps: false },
    );
    if (res.upsertedCount) {
      created++;
    } else {
      const refreshed = await Tribute.updateOne({ slug: t.id, adminEdited: { $ne: true } }, { $set: fields });
      if (refreshed.modifiedCount) updated++;
    }
  }
  console.log(`Tributes: ${created} created, ${updated} updated, ${TRIBUTES_SEED.length} total in the collection.`);

  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
  if (ADMIN_EMAIL && ADMIN_PASSWORD) {
    const email = ADMIN_EMAIL.trim().toLowerCase();
    if (await User.exists({ email })) {
      console.log(`Admin ${email} already exists (use \`npm run create-admin\` to reset the password).`);
    } else {
      if (ADMIN_PASSWORD.length < 10) throw new Error("ADMIN_PASSWORD must be at least 10 characters.");
      await User.create({ email, name: ADMIN_NAME || "Family Admin", passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12) });
      console.log(`Admin created: ${email}`);
    }
  } else {
    console.log("ADMIN_EMAIL / ADMIN_PASSWORD not set — skipped creating an admin.");
  }

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});
