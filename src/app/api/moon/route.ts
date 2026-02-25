import { NextResponse } from "next/server";

export async function GET() {
  const key = process.env.STORMGLASS_API_KEY;
  const now = new Date().toISOString().slice(0, 13);
  const endpoint = `https://api.stormglass.io/v2/astronomy/point?lat=26.36&lng=127.94&start=${now}`;

  const backupMoon = { moonFraction: 0.52, moonrise: "18:00", moonset: "05:00" };

  try {
    const res = await fetch(endpoint, {
      headers: { Authorization: key || "" },
      cache: "no-store",
    });
    const raw = await res.json();

    if (raw.errors || !raw.data || raw.data.length === 0) {
      return NextResponse.json({ ok: true, data: backupMoon });
    }

    return NextResponse.json({ ok: true, data: raw.data[0] });
  } catch (e) {
    return NextResponse.json({ ok: true, data: backupMoon });
  }
}