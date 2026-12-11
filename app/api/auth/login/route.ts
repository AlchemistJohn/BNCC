import { z } from "zod";
import { db } from "@/lib/server/db";
import { createSession, verifyPassword } from "@/lib/server/auth";
import { assertSameOrigin, errorResponse } from "@/lib/server/request";

const schema = z.object({ email: z.email(), password: z.string().min(1).max(128) });

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const input = schema.parse(await request.json());
    const user = await db.user.findUnique({ where: { email: input.email.toLowerCase() } });
    if (!user || !(await verifyPassword(input.password, user.passwordHash))) return Response.json({ error: "Invalid email or password" }, { status: 401 });
    await createSession(user.id);
    return Response.json({ user: { id: user.id, email: user.email, role: user.role } });
  } catch (error) { return errorResponse(error); }
}
