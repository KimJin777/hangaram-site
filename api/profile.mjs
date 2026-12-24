// 공개_프로필 표에서 이름, 지원 분야, 소개를 읽어 돌려줍니다.
export default async function handler(request, response) {
  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    console.error("SUPABASE_URL 또는 SUPABASE_PUBLISHABLE_KEY가 없습니다.");
    return response.status(500).json({ error: "서버 설정이 빠져 있습니다." });
  }

  try {
    const url = new URL(`/rest/v1/${encodeURIComponent("공개_프로필")}`, SUPABASE_URL);
    url.searchParams.set("select", "display_name,target_role,public_summary");
    url.searchParams.set("limit", "1");

    const result = await fetch(url, {
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
      signal: AbortSignal.timeout(8000),
    });
    if (!result.ok) {
      throw new Error(`Supabase 응답 ${result.status}: ${await result.text()}`);
    }

    const [profile] = await result.json();
    if (!profile) {
      return response.status(404).json({ error: "공개_프로필에 내용이 없습니다." });
    }
    return response.status(200).json(profile);
  } catch (error) {
    console.error("프로필 읽기 실패:", error);
    return response.status(502).json({ error: "프로필을 읽지 못했습니다." });
  }
}
