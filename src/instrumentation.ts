// Runs once when the Next.js server boots. Starts the outreach scheduler on
// your machine (OUTREACH_ENABLED=true); does nothing on a public deployment.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const on = process.env.OUTREACH_ENABLED;
  if (on !== "true" && on !== "1") return;
  const { startScheduler } = await import("@/lib/outreach/engine");
  startScheduler();
}
