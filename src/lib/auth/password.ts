import "server-only";
import bcrypt from "bcryptjs";

const ROUNDS = 12;
// Compared against when an email is unknown, so response time doesn't reveal which emails exist.
const DUMMY_HASH = "$2b$12$uxh9dn97as9Rh2VBKEoSfuG6WFek/.DR6HhYHAfctXXc7WOKQeL2e";

export const hashPassword = (plain: string) => bcrypt.hash(plain, ROUNDS);

export async function verifyPassword(plain: string, hash: string | null | undefined) {
  const ok = await bcrypt.compare(plain, hash ?? DUMMY_HASH);
  return Boolean(hash) && ok;
}
