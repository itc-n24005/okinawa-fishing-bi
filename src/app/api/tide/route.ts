import { NextResponse } from "next/server";

export async function GET() {
  const key = process.env.STORMGLASS_API_KEY;
  // 常に「今日」のデータをリクエスト
  const now = new Date();
  const start = now.toISOString().slice(0, 13);

  const endpoint = `https://api.stormglass.io/v2/tide/extremes/point?lat=26.36&lng=127.94&start=${start}`;

  // --- APIが死んでいる時のための「身代わりデータ」 ---
  const backupData = [
    { time: `${now.toISOString().slice(0, 10)}T00:00:00+00:00`, height: 1.2 },
    { time: `${now.toISOString().slice(0, 10)}T06:00:00+00:00`, height: 1.8 },
    { time: `${now.toISOString().slice(0, 10)}T12:00:00+00:00`, height: 0.5 },
    { time: `${now.toISOString().slice(0, 10)}T18:00:00+00:00`, height: 1.5 },
    { time: `${now.toISOString().slice(0, 10)}T23:59:00+00:00`, height: 0.3 },
  ];

  try {
    const res = await fetch(endpoint, {
      headers: { Authorization: key || "" },
      cache: "no-store",
    });
    const raw = await res.json();

    // エラー(quota exceeded等)があればバックアップを返す
    if (raw.errors || !raw.data) {
      console.warn("Tide API limit reached. Using backup data.");
      return NextResponse.json({ ok: true, data: backupData });
    }

    return NextResponse.json({ ok: true, data: raw.data });
  } catch (e) {
    return NextResponse.json({ ok: true, data: backupData });
  }
}