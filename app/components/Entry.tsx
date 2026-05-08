import Link from "next/link";

const specs = [
  { label: "Period", val: "2026年 夏 / 約1ヶ月" },
  { label: "Capacity", val: "定員 12名" },
  { label: "Field", val: "逗子 + 南房総 + Online" },
  { label: "For", val: "非エンジニア歓迎" },
];

export default function Entry() {
  return (
    <section id="apply" style={{
      background: "var(--sea-deep)",
      color: "var(--paper)",
      padding: "140px 0",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background photo */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('/images/photo-tatami-work.jpg')",
        backgroundSize: "cover", backgroundPosition: "center",
        opacity: 0.18,
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(23, 48, 64, 0.85), rgba(23, 48, 64, 0.95))",
      }} />

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "0 32px", position: "relative", zIndex: 1, textAlign: "center" }}>
        <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 22, color: "rgba(245, 239, 228, 0.7)", marginBottom: 12 }}>
          — Cohort 01 · Now Recruiting
        </div>
        <h2 style={{
          fontFamily: "var(--font-serif)", fontSize: "clamp(34px, 4.5vw, 56px)",
          fontWeight: 600, margin: "0 0 24px", color: "var(--paper)", lineHeight: 1.3,
        }}>
          第1期、はじまります。
        </h2>
        <p style={{ fontSize: 16, lineHeight: 2, color: "rgba(245, 239, 228, 0.82)", maxWidth: 600, margin: "0 auto 40px" }}>
          作りたい何かが既にある人も、まだ霧の中の人も。<br />
          手を動かしながら、一緒に輪郭を見つけにいきましょう。
        </p>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24,
          maxWidth: 880, margin: "0 auto 48px",
          textAlign: "left", padding: "36px 32px",
          border: "1px solid rgba(245, 239, 228, 0.18)",
          background: "rgba(0,0,0,0.15)",
        }}>
          {specs.map(({ label, val }) => (
            <div key={label}>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 6 }}>{label}</div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: 16, color: "var(--paper)" }}>{val}</div>
            </div>
          ))}
        </div>

        <Link href="https://forms.gle/NyhPPVYhdAuSDBEa6" target="_blank" rel="noopener" style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "18px 36px",
          background: "var(--terracotta)", color: "var(--paper)",
          textDecoration: "none", borderRadius: 999,
          fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 500,
          letterSpacing: "0.04em", border: "1px solid var(--terracotta)",
        }}>
          第1期エントリー / お知らせ希望 <span style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>→</span>
        </Link>
      </div>
    </section>
  );
}
