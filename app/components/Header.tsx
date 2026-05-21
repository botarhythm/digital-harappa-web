"use client";
import Link from "next/link";

export default function Header() {
  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      backdropFilter: "blur(12px)",
      background: "rgba(245, 239, 228, 0.92)",
      borderBottom: "1px solid var(--line-soft)",
    }}>
      <div className="resp-container" style={{
        maxWidth: 1240,
        margin: "0 auto",
        padding: "14px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}>
        <Link href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{
            width: 32, height: 32, borderRadius: "50%",
            background: "var(--sea-deep)", color: "var(--paper)",
            display: "grid", placeItems: "center",
            fontSize: 13,
            fontFamily: "var(--font-display)",
          }}>原</span>
          <span className="resp-logo-text resp-hide" style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 22,
            color: "var(--sea-deep)",
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
          }}>Digital Harappa Daigaku</span>
          <span className="resp-logo-jp" style={{
            fontFamily: "var(--font-serif)",
            fontStyle: "normal",
            fontSize: 14,
            color: "var(--ink)",
            borderLeft: "1px solid var(--line)",
            paddingLeft: 12,
            marginLeft: 4,
            whiteSpace: "nowrap",
          }}>デジタル原っぱ大学</span>
        </Link>

        <div style={{
          display: "flex",
          gap: 28,
          alignItems: "center",
          fontFamily: "var(--font-sans)",
          fontSize: 13,
          color: "var(--ink-soft)",
        }}>
          {["#context", "#curriculum", "#works", "#voices", "#guides"].map((href, i) => {
            const labels = ["Context", "Curriculum", "Works", "Voices", "Guides"];
            return (
              <Link key={href} href={href} className="resp-hide" style={{ textDecoration: "none", color: "var(--ink-soft)" }}>
                {labels[i]}
              </Link>
            );
          })}
          <Link href="#apply" className="resp-entry-btn" style={{
            background: "var(--sea-deep)",
            color: "var(--paper)",
            padding: "8px 18px",
            borderRadius: 999,
            fontSize: 12,
            letterSpacing: "0.04em",
            textDecoration: "none",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}>
            キャンセル待ち・2期案内
          </Link>
        </div>
      </div>
    </nav>
  );
}
