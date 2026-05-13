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

          {/* Right: Map visual */}
          <div style={{ position: "relative", aspectRatio: "1", background: "var(--sea-deep)", overflow: "hidden" }}>
            <div style={{
              position: "absolute", inset: 0,
              backgroundImage: "url('/images/photo-discussion.jpg')",
              backgroundSize: "cover", backgroundPosition: "center",
              opacity: 0.92,
            }} />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, transparent 50%, rgba(23, 48, 64, 0.55) 100%)",
            }} />
            <div style={{
              position: "absolute", top: "30%", left: "18%",
              width: "60%", height: 1,
              background: "repeating-linear-gradient(90deg, rgba(245,239,228,0.7) 0, rgba(245,239,228,0.7) 4px, transparent 4px, transparent 10px)",
              transform: "rotate(20deg)", zIndex: 1,
            }} />
            <div style={{ position: "absolute", zIndex: 2, top: "18%", left: "12%", color: "var(--paper)", fontFamily: "var(--font-display)", fontStyle: "italic" }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "var(--terracotta)", boxShadow: "0 0 0 6px rgba(196, 117, 74, 0.25)", marginBottom: 10 }} />
              <div style={{ fontSize: 22 }}>Zushi</div>
              <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: "0.1em", fontFamily: "var(--font-mono)", fontStyle: "normal" }}>35.297°N · 139.585°E</div>
            </div>
            <div style={{ position: "absolute", zIndex: 2, bottom: "22%", right: "14%", color: "var(--paper)", fontFamily: "var(--font-display)", fontStyle: "italic" }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "var(--terracotta)", boxShadow: "0 0 0 6px rgba(196, 117, 74, 0.25)", marginBottom: 10 }} />
              <div style={{ fontSize: 22 }}>Minami Boso</div>
              <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: "0.1em", fontFamily: "var(--font-mono)", fontStyle: "normal" }}>34.999°N · 139.838°E</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
