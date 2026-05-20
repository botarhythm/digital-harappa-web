import Link from "next/link";

export default function Hero() {
  return (
    <header style={{
      position: "relative",
      minHeight: "92vh",
      padding: "80px 0 120px",
      display: "flex",
      alignItems: "center",
      overflow: "hidden",
    }}>
      <div className="resp-container" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px", width: "100%", position: "relative", zIndex: 1 }}>
        <div className="resp-grid" style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: 60,
          alignItems: "center",
        }}>
          {/* Left: Text */}
          <div>
            <div className="resp-nowrap" style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: 18,
              color: "var(--terracotta)",
              marginBottom: 24,
              display: "flex",
              alignItems: "center",
              gap: 14,
              whiteSpace: "nowrap",
            }}>
              <span style={{ width: 36, height: 1, background: "var(--terracotta)", display: "inline-block", flexShrink: 0 }} />
              Digital Harappa Daigaku · Cohort 01
              <span style={{
                fontFamily: "var(--font-sans)",
                fontStyle: "normal",
                fontSize: 11,
                fontWeight: 600,
                padding: "2px 8px",
                background: "rgba(196, 117, 74, 0.15)",
                color: "var(--terracotta)",
                borderRadius: 4,
                border: "1px solid rgba(196, 117, 74, 0.3)",
                marginLeft: 8,
              }}>SOLD OUT</span>
            </div>

            <div className="resp-nowrap" style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: 22,
              color: "var(--sea)",
              marginBottom: 12,
              whiteSpace: "nowrap",
            }}>
              Bridging the Gap between Vision and Reality.
            </div>

            <h1 style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 600,
              fontSize: "clamp(28px, 4vw, 54px)",
              lineHeight: 1.3,
              letterSpacing: "-0.01em",
              margin: "0 0 28px",
              color: "var(--sea-deep)",
              wordBreak: "keep-all",
              overflowWrap: "anywhere",
            }}>
              「思考」と「実装」の<br />
              距離を<span style={{ position: "relative", display: "inline-block" }}>
                ゼロにする
                <span style={{
                  position: "absolute",
                  left: -2, right: -2, bottom: 4, height: 12,
                  background: "var(--terracotta)",
                  opacity: 0.22,
                  zIndex: -1,
                  borderRadius: 2,
                }} />
              </span>。
            </h1>

            <p style={{
              fontSize: 17,
              lineHeight: 2,
              color: "var(--ink-soft)",
              maxWidth: 520,
              marginBottom: 36,
            }}>
              描いたビジョンを、誰かに託すのはもう終わり。消費者から創造者へ、評価者から実験者へ。AIと共に自らの手で世界を記述する仲間よ、集まれ。
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", marginBottom: 56 }}>
              <Link href="#apply" style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "16px 28px",
                background: "var(--sea-deep)",
                color: "var(--paper)",
                textDecoration: "none",
                borderRadius: 999,
                fontFamily: "var(--font-sans)",
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: "0.04em",
                border: "1px solid var(--sea-deep)",
              }}>
                キャンセル待ち＆2期優先案内 <span style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>→</span>
              </Link>
              <Link href="#works" style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "16px 28px",
                background: "transparent",
                color: "var(--sea-deep)",
                textDecoration: "none",
                borderRadius: 999,
                fontFamily: "var(--font-sans)",
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: "0.04em",
                border: "1px solid var(--line)",
              }}>
                第0期の制作物を見る
              </Link>
            </div>

            <div style={{
              display: "flex",
              gap: 40,
              flexWrap: "wrap",
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              color: "var(--ink-soft)",
              letterSpacing: "0.06em",
            }}>
              {[
                { label: "NEXT COHORT", val: "第2期 / 準備中（キャンセル待ち受付中）" },
                { label: "FIELD", val: "逗子 × 南房総" },
                { label: "DURATION", val: "1ヶ月 Sprint" },
              ].map(({ label, val }) => (
                <div key={label}>
                  <strong style={{ display: "block", fontSize: 11, opacity: 0.65, marginBottom: 4, fontWeight: 400 }}>{label}</strong>
                  <span style={{ fontFamily: "var(--font-serif)", fontSize: 15, color: "var(--ink)", letterSpacing: 0 }}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image collage */}
          <div className="resp-hero-photo" style={{ position: "relative", aspectRatio: "4/5" }}>
            <div className="resp-hero-badge" style={{
              position: "absolute",
              top: -10, left: -20,
              width: 110, height: 110,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #7c2d12, #991b1b)",
              color: "var(--paper)",
              display: "grid",
              placeItems: "center",
              textAlign: "center",
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              lineHeight: 1.1,
              transform: "rotate(-8deg)",
              boxShadow: "0 8px 24px -8px rgba(153, 27, 27, 0.6)",
              zIndex: 2,
            }}>
              <div>
                <span className="resp-hero-badge-num" style={{ fontSize: 20, display: "block", fontWeight: 600, letterSpacing: "0.05em", marginBottom: 2 }}>満員御礼</span>
                <span className="resp-hero-badge-sub" style={{ fontSize: 10, letterSpacing: "0.08em", fontStyle: "normal", fontFamily: "var(--font-sans)", opacity: 0.9 }}>1st COHORT<br/>SOLD OUT</span>
              </div>
            </div>

            <div style={{
              position: "absolute",
              inset: "0 30px 60px 0",
              backgroundImage: "url('/images/photo-meeting-1.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: "0 30px 60px -20px rgba(23, 48, 64, 0.25)",
            }} />

            <div style={{
              position: "absolute",
              width: "50%",
              aspectRatio: "4/3",
              right: 0, bottom: 0,
              backgroundImage: "url('/images/photo-group-laugh.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              border: "8px solid var(--paper)",
              boxShadow: "0 20px 40px -10px rgba(23, 48, 64, 0.3)",
            }} />
          </div>
        </div>
      </div>
    </header>
  );
}
