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
    const rows = text.trim().split("\n").filter(Boolean);
    const responseCount = Math.max(0, rows.length - 1); // 1行目はヘッダー
    const remaining = Math.max(0, CAPACITY - responseCount);

    return NextResponse.json({ remaining, responseCount, capacity: CAPACITY });
  } catch {
    return NextResponse.json({ remaining: null, error: "unknown" }, { status: 500 });
  }
}
