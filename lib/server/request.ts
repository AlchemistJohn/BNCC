import "server-only";

export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) {
    throw new Error("Cross-origin request rejected");
  }
}

export function errorResponse(error: unknown, fallback = "Request failed") {
  const message = error instanceof Error ? error.message : fallback;
  const status = message.includes("configured") ? 503 : message.includes("Unauthorized") ? 401 : 400;
  return Response.json({ error: message }, { status });
}
