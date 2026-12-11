import { currentUser } from "@/lib/server/auth";
import { createSignatureRequest } from "@/lib/server/providers";
import { assertSameOrigin, errorResponse } from "@/lib/server/request";

export async function POST(request: Request) {
  try { assertSameOrigin(request); const user = await currentUser(); if (!user) throw new Error("Unauthorized"); return Response.json(await createSignatureRequest({ name: `${user.firstName} ${user.lastName}`, email: user.email })); }
  catch (error) { return errorResponse(error); }
}
