/**
 * Creates an admin, or resets an existing admin's password.
 *
 *   npm run create-admin -- --email someone@example.com --name "Tolu Idowu"
 *
 * The password is asked for interactively (never stored in shell history).
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { User } from "../src/lib/models/User";
import { Session } from "../src/lib/models/Session";

function arg(name: string) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
}

async function askHidden(question: string): Promise<string> {
  const rl = createInterface({ input: stdin, output: stdout, terminal: true });
  const write = (rl as unknown as { _writeToOutput: (s: string) => void });
  const original = write._writeToOutput.bind(rl);
  write._writeToOutput = (s: string) => original(s.startsWith(question) ? s : "*");
  const answer = await rl.question(question);
  rl.close();
  stdout.write("\n");
  return answer;
}

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set.");
  const email = (arg("email") ?? process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  if (!email) throw new Error('Pass --email "someone@example.com".');
  const name = arg("name") ?? process.env.ADMIN_NAME ?? "Family Admin";

  const password = await askHidden(`Password for ${email} (10+ characters): `);
  if (password.length < 10) throw new Error("Password must be at least 10 characters.");
  const confirm = await askHidden("Repeat password: ");
  if (password !== confirm) throw new Error("Passwords do not match.");

  await mongoose.connect(uri);
  const passwordHash = await bcrypt.hash(password, 12);
  const existing = await User.findOne({ email });
  if (existing) {
    await User.updateOne({ _id: existing._id }, { passwordHash, name: arg("name") ?? existing.name });
    await Session.deleteMany({ userId: existing._id }); // sign out everywhere
    console.log(`Password reset for ${email}. All their sessions were signed out.`);
  } else {
    await User.create({ email, name, passwordHash });
    console.log(`Admin created: ${email}`);
  }
  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error(err instanceof Error ? err.message : err);
  await mongoose.disconnect();
  process.exit(1);
});
