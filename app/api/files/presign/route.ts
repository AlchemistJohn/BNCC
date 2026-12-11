import { z } from "zod";
import { currentUser } from "@/lib/server/auth";
import { createUploadUrl } from "@/lib/server/storage";
import { assertSameOrigin, errorResponse } from "@/lib/server/request";

const schema = z.object({ filename: z.string().min(1).max(180), contentType: z.string().min(1).max(100), size: z.number().int().positive() });
export async function POST(request: Request) {
  try { assertSameOrigin(request); const user = await currentUser(); if (!user) throw new Error("Unauthorized"); const input = schema.parse(await request.json()); return Response.json(await createUploadUrl(user.id, input.filename, input.contentType, input.size)); }
  catch (error) { return errorResponse(error); }
}
