import { z } from "zod";
import { db } from "@/lib/server/db";
import { createSession, hashPassword } from "@/lib/server/auth";
import { assertSameOrigin, errorResponse } from "@/lib/server/request";

const schema = z.object({ firstName: z.string().trim().min(1).max(80), lastName: z.string().trim().min(1).max(80), email: z.email(), password: z.string().min(12).max(128), phone: z.string().trim().max(30).optional() });

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const input = schema.parse(await request.json());
    const email = input.email.toLowerCase();
    const existing = await db.user.findUnique({ where: { email } });
    if (existing) return Response.json({ error: "An account already exists for this email" }, { status: 409 });
    const { password, ...profile } = input;
    const user = await db.user.create({ data: { ...profile, email, passwordHash: await hashPassword(password), client: { create: {} } } });
    await createSession(user.id);
    return Response.json({ user: { id: user.id, email: user.email, role: user.role } }, { status: 201 });
  } catch (error) { return errorResponse(error); }
}
