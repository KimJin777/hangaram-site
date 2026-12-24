export function GET() {
  return new Response("안녕, 한가람", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
