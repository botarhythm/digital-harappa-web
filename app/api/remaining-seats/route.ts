import { NextResponse } from "next/server";

const SHEET_ID = "1IOokcpSGglbc2i2vymAlACLZOtjB7eWLRoARBuHFCbs";
const GID = "53345339";
const CAPACITY = 15;

export async function GET() {
  try {
    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${GID}`;
    const res = await fetch(url, { next: { revalidate: 300 } });

    if (!res.ok) {
      return NextResponse.json({ remaining: null, error: "fetch_failed" }, { status: 502 });
    }

    const text = await res.text();
    // タイムスタンプ（YYYY/MM/DD H...）で始まる行だけを集計。自由記述欄の改行を含む行を除外する
    const responseCount = (text.match(/^\d{4}\/\d{2}\/\d{2} /gm) ?? []).length;
    const remaining = Math.max(0, CAPACITY - responseCount);

    return NextResponse.json({ remaining, responseCount, capacity: CAPACITY });
  } catch {
    return NextResponse.json({ remaining: null, error: "unknown" }, { status: 500 });
  }
}
