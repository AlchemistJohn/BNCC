import { z } from "zod";
import { currentUser } from "@/lib/server/auth";
import { sendEmail, sendSms } from "@/lib/server/providers";
import { assertSameOrigin, errorResponse } from "@/lib/server/request";

const schema = z.discriminatedUnion("channel", [
  z.object({ channel: z.literal("email"), to: z.email(), subject: z.string().min(1).max(150), message: z.string().min(1).max(5000) }),
  z.object({ channel: z.literal("sms"), to: z.string().min(7).max(30), message: z.string().min(1).max(1000) }),
]);
export async function POST(request: Request) {
  try {
    assertSameOrigin(request); const user = await currentUser(); if (!user || user.role === "CLIENT") throw new Error("Unauthorized");
    const input = schema.parse(await request.json());
    const result = input.channel === "email" ? await sendEmail({ to: input.to, subject: input.subject, html: `<p>${input.message.replace(/[<>&]/g, "")}</p>` }) : await sendSms({ to: input.to, body: input.message });
    return Response.json(result);
  } catch (error) { return errorResponse(error); }
}
