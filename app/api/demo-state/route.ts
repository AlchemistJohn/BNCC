import { Prisma } from "@prisma/client";
import { z } from "zod";
import { currentUser } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { assertSameOrigin, errorResponse } from "@/lib/server/request";

const stateSchema = z.object({ clients: z.array(z.unknown()).max(500), consultationRequests: z.array(z.unknown()).max(500) });
async function allowed() { return process.env.AUTH_ENFORCEMENT !== "true" || Boolean(await currentUser()); }

export async function GET() {
  if (!(await allowed())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const record = await db.appState.findUnique({ where: { key: "shared-demo" } });
  return Response.json({ state: record?.data ?? null });
}

export async function PUT(request: Request) {
  try {
    assertSameOrigin(request); if (!(await allowed())) throw new Error("Unauthorized");
    const state = stateSchema.parse(await request.json());
    await db.appState.upsert({ where: { key: "shared-demo" }, create: { key: "shared-demo", data: state as Prisma.InputJsonValue }, update: { data: state as Prisma.InputJsonValue } });
    return Response.json({ ok: true });
  } catch (error) { return errorResponse(error); }
}
