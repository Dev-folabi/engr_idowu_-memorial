import { SignJWT, jwtVerify } from "jose";

/**
 * Signed session token kept in an httpOnly cookie. It carries only the database
 * session id and its expiry. This file has no Node-only imports so `proxy.ts`
 * can use it for fast, optimistic checks.
 */
export const SESSION_COOKIE = "sai_session";
export const SESSION_DAYS = 7;

export interface SessionPayload {
  sid: string;
  exp: number;
}

function key() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) throw new Error("AUTH_SECRET must be set (32+ characters).");
  return new TextEncoder().encode(secret);
}

export async function encrypt(sid: string, expiresAt: Date) {
  return new SignJWT({ sid })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(key());
}

export async function decrypt(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    return typeof payload.sid === "string" && typeof payload.exp === "number"
      ? { sid: payload.sid, exp: payload.exp }
      : null;
  } catch {
    return null;
  }
}
