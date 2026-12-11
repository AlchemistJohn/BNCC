import { endSession } from "@/lib/server/auth";
import { assertSameOrigin, errorResponse } from "@/lib/server/request";

export async function POST(request: Request) {
  try { assertSameOrigin(request); await endSession(); return Response.json({ ok: true }); }
  catch (error) { return errorResponse(error); }
}
