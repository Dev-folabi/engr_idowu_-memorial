import "server-only";
import { cookies, headers } from "next/headers";
import { connectDB } from "../db";
import { Session } from "../models/Session";
import { env } from "../env";
import { SESSION_COOKIE, SESSION_DAYS, decrypt, encrypt } from "./token";

export async function createSession(userId: string) {
  await connectDB();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const userAgent = (await headers()).get("user-agent")?.slice(0, 300);
  const session = await Session.create({ userId, expiresAt, userAgent });
  const token = await encrypt(session._id.toString(), expiresAt);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function deleteSession() {
  const store = await cookies();
  const payload = await decrypt(store.get(SESSION_COOKIE)?.value);
  if (payload) {
    await connectDB();
    await Session.deleteOne({ _id: payload.sid });
  }
  store.delete(SESSION_COOKIE);
}
