import "server-only";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redis, redisConfigured } from "./redis";

const cookieName = "admin_session";
const sessionSeconds = 60 * 60 * 24 * 7;
const attemptWindowSeconds = 60 * 15;
const maxAttempts = 8;
const minPasswordLength = 12;

const password = process.env.ADMIN_PASSWORD ?? "";

export const adminConfigured = redisConfigured && password.length >= minPasswordLength;

const digest = (value: string) => createHash("sha256").update(value).digest();

// A chave depende da senha: trocar ADMIN_PASSWORD encerra todas as sessões.
const sessionKey = (token: string) =>
  `session:${createHmac("sha256", password).update(token).digest("hex")}`;

export async function isSignedIn() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !adminConfigured) return false;
  return (await redis<number>("EXISTS", sessionKey(token))) === 1;
}

export async function signIn(attempt: string): Promise<"ok" | "wrong" | "blocked"> {
  if (!adminConfigured) return "wrong";

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const attemptsKey = `login:${digest(ip).toString("hex")}`;
  await redis("SET", attemptsKey, 0, "EX", attemptWindowSeconds, "NX");
  if ((await redis<number>("INCR", attemptsKey)) > maxAttempts) return "blocked";

  if (!timingSafeEqual(digest(attempt), digest(password))) return "wrong";

  const token = randomBytes(32).toString("base64url");
  await redis("SET", sessionKey(token), 1, "EX", sessionSeconds);
  await redis("DEL", attemptsKey);
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: sessionSeconds,
  });
  return "ok";
}

export async function signOut() {
  const store = await cookies();
  const token = store.get(cookieName)?.value;
  if (token) await redis("DEL", sessionKey(token));
  store.delete({ name: cookieName, path: "/admin" });
}
