import { env } from "@/lib/env";

// Optional: lets an external scheduler (e.g. Windows Task Scheduler + curl) run
// a cycle: GET /api/outreach/tick with header "Authorization: Bearer <CRON_SECRET>".
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!env.outreachEnabled || !env.cronSecret) return new Response("Not found", { status: 404 });
  if (req.headers.get("authorization") !== `Bearer ${env.cronSecret}`) return new Response("Unauthorized", { status: 401 });
  const { tick } = await import("@/lib/outreach/engine");
  return Response.json(await tick());
}
