import { NextRequest } from "next/server";

export function getUserId(req: NextRequest): string | undefined {
  const token = req.headers.get("x-user-id");
  return token ?? undefined;
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() ?? "local";
}
