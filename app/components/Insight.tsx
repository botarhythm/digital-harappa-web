export default function Insight() {
  return (
    <section id="insight" className="resp-section" style={{
      background: "var(--sea-deep)",
      color: "var(--paper)",
      padding: "140px 0",
      position: "relative",
      overflow: "hidden",
    }}>
      <div className="resp-container" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ marginBottom: 64, maxWidth: 760 }}>
          <div style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 14,
            color: "#d8a585",
            letterSpacing: "0.1em",
            marginBottom: 12,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}>
            <span style={{ width: 24, height: 1, background: "#d8a585", display: "inline-block" }} />
            02 / Insight
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 20, color: "rgba(245, 239, 228, 0.7)", marginBottom: 8 }}>
            Why You. Why Now.
          </div>
          <h2 style={{
            fontFamily: "var(--font-serif)",
            fontWeight: 600,
            fontSize: "clamp(30px, 3.6vw, 46px)",
            lineHeight: 1.3,
            color: "var(--paper)",
            margin: "0 0 24px",
            letterSpacing: "-0.01em",
          }}>
            なぜ今、<br />あなたがやるのか。
          </h2>
        </div>

        <div className="resp-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div style={{ fontSize: 17, lineHeight: 2, color: "rgba(245, 239, 228, 0.82)" }}>
            <p>あなたは既に、高い解像度で課題が見えているはずです。あとは「作る」だけ。</p>
            <p>これまではエンジニアに依頼するか、諦めるしかありませんでした。しかし、Vibe Coding（AIとの共創）の登場で、ルールは変わりました。</p>
            <p>コードが書けなくても、論理と情熱があれば、アプリケーションはあなたの言葉から直接生まれます。</p>
            <p>これは「プログラミング学習」ではありません。<strong style={{ color: "var(--paper)", fontWeight: 600, background: "linear-gradient(transparent 60%, rgba(196, 117, 74, 0.5) 60%)", padding: "0 4px" }}>あなたの「実行力の獲得」</strong>です。</p>
          </div>

          <div>
            <p style={{
              borderLeft: "2px solid var(--terracotta)",
              padding: "12px 0 12px 28px",
              fontFamily: "var(--font-serif)",
              fontSize: 24,
              lineHeight: 1.7,
              color: "var(--paper)",
              margin: 0,
            }}>
              まずは手を動かして、<br />
              自分が「できる」という<br />
              自信を得ること。<br />
              この一歩を踏み出せるかどうかが<br />
              すべて。
              <span style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: 16,
                color: "rgba(245, 239, 228, 0.6)",
                marginTop: 16,
                display: "block",
              }}>— first, get your hands dirty.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
