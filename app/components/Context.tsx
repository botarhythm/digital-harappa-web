export default function Context() {
  return (
    <section id="context" className="resp-section" style={{
      padding: "120px 0",
      background: "linear-gradient(180deg, var(--paper) 0%, var(--paper-warm) 100%)",
      position: "relative",
    }}>
      <div className="resp-container" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div className="resp-grid" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}>
          {/* Left: Text */}
          <div>
            <div style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: 14,
              color: "var(--terracotta)",
              letterSpacing: "0.1em",
              marginBottom: 12,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}>
              <span style={{ width: 24, height: 1, background: "var(--terracotta)", display: "inline-block" }} />
              01 / Context
            </div>
            <div style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: 20,
              color: "var(--sea)",
              marginBottom: 8,
            }}>
              Two Bases, One Sea.
            </div>
            <h2 style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 600,
              fontSize: "clamp(30px, 3.6vw, 46px)",
              lineHeight: 1.3,
              color: "var(--sea-deep)",
              margin: "0 0 24px",
              letterSpacing: "-0.01em",
            }}>
              2つの拠点、<br />1つの海。
            </h2>
            <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)", marginBottom: 32 }}>
              「原っぱ」の精神が根付く街、逗子。<br />
              そこから海を隔てた対岸、南房総。<br />
              物理的な距離はあっても、デジタルの海に境界線はありません。
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {[
                { place: "Zushi", sub: "逗子 / 神奈川", desc: "家族と原っぱで遊んだその延長で、AIと向き合う。日常の中に「つくる」を取り戻す拠点。" },
                { place: "M. Boso", sub: "南房総 / 千葉", desc: "0期は廃校をリノベーションした「シラハマ校舎」で実施。会場は回によって変わるけれど、海風に当たりながら集中して実装する非日常はそのまま。" },
                { place: "Online", sub: "Discord / Anywhere", desc: "3週間のVibe Coding期間は、互いの試行錯誤のログを共有する実験場として機能する。" },
              ].map(({ place, sub, desc }, i, arr) => (
                <div key={place} style={{
                  display: "grid",
                  gridTemplateColumns: "100px 1fr",
                  gap: 24,
                  paddingBottom: 24,
                  borderBottom: i < arr.length - 1 ? "1px solid var(--line-soft)" : "none",
                }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 22, color: "var(--terracotta)" }}>{place}</div>
                    <small style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", letterSpacing: "0.1em", fontFamily: "var(--font-sans)", marginTop: 2 }}>{sub}</small>
                  </div>
                  <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: 15, lineHeight: 1.95 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Two location photos */}
          <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
            <div style={{ flex: 1, position: "relative", aspectRatio: "2/3", overflow: "hidden", background: "var(--sea-deep)" }}>
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: "url('/images/photo-discussion.jpg')",
                backgroundSize: "cover", backgroundPosition: "center",
              }} />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(180deg, transparent 55%, rgba(23, 48, 64, 0.6) 100%)",
              }} />
              <div style={{
                position: "absolute", bottom: 16, left: 16, zIndex: 2,
                fontFamily: "var(--font-display)", fontStyle: "italic",
                fontSize: 22, color: "var(--paper)",
              }}>Zushi</div>
            </div>
            <div style={{ flex: 1, position: "relative", aspectRatio: "2/3", overflow: "hidden", background: "var(--sea-deep)" }}>
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: "url('/images/DSC_0705.JPG')",
                backgroundSize: "cover", backgroundPosition: "center",
              }} />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(180deg, transparent 55%, rgba(23, 48, 64, 0.6) 100%)",
              }} />
              <div style={{
                position: "absolute", bottom: 16, left: 16, zIndex: 2,
                fontFamily: "var(--font-display)", fontStyle: "italic",
                fontSize: 22, color: "var(--paper)",
              }}>Minamibousou</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
