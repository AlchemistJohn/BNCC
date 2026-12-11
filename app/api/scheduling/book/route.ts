import { z } from "zod";
import { createCalBooking } from "@/lib/server/providers";
import { assertSameOrigin, errorResponse } from "@/lib/server/request";

const schema = z.object({ start: z.iso.datetime(), name: z.string().trim().min(1).max(120), email: z.email(), timeZone: z.string().min(1).max(100) });
export async function POST(request: Request) {
  try { assertSameOrigin(request); return Response.json(await createCalBooking(schema.parse(await request.json()))); }
  catch (error) { return errorResponse(error); }
}
