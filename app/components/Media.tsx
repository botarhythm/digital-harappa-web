import Link from "next/link";

const mediaItems = [
  { kind: "Concept Movie", title: "コンセプトムービー", en: "why we do this", arrow: "watch →", href: "https://www.youtube.com/embed/jKVpwjkDVzw" },
  { kind: "YouTube Channel", title: "デジタル原っぱ大学\nYouTubeチャンネル", en: "activity log & dialogues", arrow: "channel →", href: "https://youtube.com/channel/UCw6hUbyuco-Gnh1cck3_XDA" },
  { kind: "Podcast", title: "デジタル原っぱ Podcast", en: "on Spotify", arrow: "listen →", href: "https://open.spotify.com/episode/2ynQFEtBOCfYoWJ9r9U8xD" },
];

export default function Media() {
  return (
    <section id="media" className="resp-section" style={{ padding: "120px 0", background: "var(--paper)" }}>
      <div className="resp-container" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ marginBottom: 24, maxWidth: 760 }}>
          <div style={{
            fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 14,
            color: "var(--terracotta)", letterSpacing: "0.1em", marginBottom: 12,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ width: 24, height: 1, background: "var(--terracotta)", display: "inline-block" }} />
            07 / Media
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 20, color: "var(--sea)", marginBottom: 8 }}>Voice & Video.</div>
          <h2 style={{
            fontFamily: "var(--font-serif)", fontWeight: 600,
            fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.3,
            color: "var(--sea-deep)", margin: "0 0 24px", letterSpacing: "-0.01em",
          }}>
            発信もの。
          </h2>
          <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)" }}>デジタル原っぱの活動やメッセージを、動画と音声でお届けします。</p>
        </div>

        <div className="resp-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {mediaItems.map((m) => (
            <Link key={m.kind} href={m.href} target="_blank" rel="noopener" style={{
              border: "1px solid var(--line-soft)",
              background: "var(--paper-warm)",
              padding: 28,
              display: "flex", flexDirection: "column", gap: 14,
              textDecoration: "none", color: "inherit",
            }}>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, letterSpacing: "0.08em", opacity: 0.7 }}>— {m.kind}</div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: 19, lineHeight: 1.5, margin: 0, whiteSpace: "pre-line" }}>{m.title}</h3>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--ink-soft)" }}>{m.en}</div>
              <span style={{ marginTop: "auto", fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 14, color: "var(--terracotta)", display: "inline-block" }}>{m.arrow}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
