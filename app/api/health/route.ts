import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ service: "bncc-platform", status: "ok" });
}
