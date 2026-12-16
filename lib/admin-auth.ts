import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "niwasa_admin";

function getSecret() {
  return process.env.ADMIN_SECRET || "";
}

export function createAdminToken() {
  const secret = getSecret();
  if (!secret) return "";
  return createHmac("sha256", secret).update("niwasa-admin").digest("hex");
}

export function isAdminRequest(request: Request) {
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${ADMIN_COOKIE}=([^;]+)`));
  if (!match) return false;

  const expected = createAdminToken();
  if (!expected) return false;

  try {
    const supplied = Buffer.from(decodeURIComponent(match[1]), "utf8");
    const wanted = Buffer.from(expected, "utf8");
    return supplied.length === wanted.length && timingSafeEqual(supplied, wanted);
  } catch {
    return false;
  }
}

export function checkAdminCredentials(username: string, password: string) {
  const expectedUsername = process.env.ADMIN_USERNAME || "admin";
  const expectedPassword = process.env.ADMIN_PASSWORD || "";

  if (!expectedPassword || !getSecret()) {
    return { ok: false, message: "Admin credentials are not configured." };
  }

  const usernameBuffer = Buffer.from(username);
  const passwordBuffer = Buffer.from(password);
  const expectedUsernameBuffer = Buffer.from(expectedUsername);
  const expectedPasswordBuffer = Buffer.from(expectedPassword);

  const usernameMatches =
    usernameBuffer.length === expectedUsernameBuffer.length &&
    timingSafeEqual(usernameBuffer, expectedUsernameBuffer);
  const passwordMatches =
    passwordBuffer.length === expectedPasswordBuffer.length &&
    timingSafeEqual(passwordBuffer, expectedPasswordBuffer);

  return usernameMatches && passwordMatches
    ? { ok: true, message: "" }
    : { ok: false, message: "Invalid username or password." };
}
