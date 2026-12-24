export function GET() {
  const hasKeys = Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY
  );

  return new Response(hasKeys ? "열쇠가 부엌에 있음" : "열쇠 없음", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
