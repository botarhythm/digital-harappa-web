import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ padding: "60px 0 40px", background: "var(--paper)", borderTop: "1px solid var(--line-soft)" }}>
      <div className="resp-container" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div className="resp-footer-grid" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 24, color: "var(--sea-deep)", marginBottom: 8 }}>
              Digital Harappa Daigaku
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.8 }}>
              Bridging Vision and Reality.<br />
              逗子と南房総をつなぐ、AIと共創する原っぱ。
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 14 }}>Sections</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[["#context", "Context"], ["#curriculum", "Curriculum"], ["#works", "Works"], ["#voices", "Voices"]].map(([href, label]) => (
                <li key={href} style={{ marginBottom: 8 }}>
                  <Link href={href} style={{ color: "var(--ink-soft)", textDecoration: "none", fontSize: 13 }}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 14 }}>Connect</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                ["https://youtube.com/channel/UCw6hUbyuco-Gnh1cck3_XDA", "YouTube"],
                ["https://open.spotify.com/episode/2ynQFEtBOCfYoWJ9r9U8xD", "Podcast"],
              ].map(([href, label]) => (
                <li key={href} style={{ marginBottom: 8 }}>
                  <Link href={href} target="_blank" style={{ color: "var(--ink-soft)", textDecoration: "none", fontSize: 13 }}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: "1px solid var(--line-soft)", paddingTop: 24,
          fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 12,
          color: "var(--ink-soft)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
        }}>
          <div>© 2026 Digital Harappa Daigaku. All rights reserved.</div>
          <div>
            <a href="/behind/" style={{ color: "var(--ink-soft)", textDecoration: "none" }}>
              Behind Story — ふたりの原っぱ
            </a>
          </div>
          <div>Crafted between Zushi & Minami Boso.</div>
        </div>
      </div>
    </footer>
  );
}
