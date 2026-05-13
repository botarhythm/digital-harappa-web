export default function Curriculum() {
  const phases = [
    {
      num: "01",
      en: "Phase 01 — Ignition",
      name: "点火",
      when: "Day1・逗子 6/14(日)",
      body: [
        "自らのPCに環境を構築。基本的な操作方法を学んだうえで、その日のうちにプロトタイプを動かします。",
        "夜、時間のある方は焚火を囲んで「どのような世界を作りたいか」を語り合いましょう。",
      ],
    },
    {
      num: "02",
      en: "Phase 02 — Vibe Coding",
      name: "習慣化",
      when: "3 Weeks · Online + 拠点",
      body: [
        "日常業務の中で、AIを相棒にする習慣をインストールする。Discord上のコミュニティは、互いのコードではなく「試行錯誤のログ」を共有する実験場。",
        "逗子・南房総エリアのメンバーは、オフラインで集まるのもいい。手を動かす者同士、勝手に火がつく。",
      ],
    },
    {
      num: "03",
      en: "Phase 03 — Deployment",
      name: "放つ",
      when: "Final Day・南房総 7/11(土)",
      body: [
        "最終の成果発表の日。自らの成長を実感し、新しい旅路が始まる。完成度は問わない。しかし、必ず「世の中に公開（デプロイ）」する。",
        "自らの手でURLを生み出した事実が、あなたのマインドセットを不可逆的に変える。",
      ],
    },
  ];

  return (
    <section id="curriculum" className="resp-section" style={{ background: "var(--paper)", padding: "140px 0" }}>
      <div className="resp-container" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ marginBottom: 64, maxWidth: 760 }}>
          <div style={{
            fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 14,
            color: "var(--terracotta)", letterSpacing: "0.1em", marginBottom: 12,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ width: 24, height: 1, background: "var(--terracotta)", display: "inline-block" }} />
            03 / Curriculum
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 20, color: "var(--sea)", marginBottom: 8 }}>
            One Month Sprint.
          </div>
          <h2 style={{
            fontFamily: "var(--font-serif)", fontWeight: 600,
            fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.3,
            color: "var(--sea-deep)", margin: "0 0 24px", letterSpacing: "-0.01em",
          }}>
            思考の速度で、<br />モノを作る。
          </h2>
          <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)" }}>
            1ヶ月、3つのフェーズ。点火し、走り続け、世に放つ。<br />
            完成度は問わない。けれど必ず、自分の手でURLを生む。
          </p>
        </div>

        <div style={{ position: "relative" }}>
          <div style={{
            position: "absolute",
            top: 18, left: 14, bottom: 18, width: 1,
            background: "repeating-linear-gradient(180deg, var(--line) 0, var(--line) 4px, transparent 4px, transparent 10px)",
          }} />

          {phases.map(({ num, en, name, when, body }, i, arr) => (
            <div key={num} className="resp-curriculum" style={{
              display: "grid",
              gridTemplateColumns: "60px 1fr 1.4fr",
              gap: 32,
              padding: "40px 0",
              borderBottom: i < arr.length - 1 ? "1px solid var(--line-soft)" : "none",
              alignItems: "start",
            }}>
              <div style={{
                position: "relative",
                width: 32, height: 32, borderRadius: "50%",
                background: "var(--paper)", border: "2px solid var(--sea-deep)",
                display: "grid", placeItems: "center",
                fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 600,
                color: "var(--sea-deep)", zIndex: 1,
              }}>{num}</div>

              <div>
                <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 15, color: "var(--terracotta)", letterSpacing: "0.04em" }}>{en}</div>
                <div style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: 28, color: "var(--sea-deep)", margin: "4px 0 12px", lineHeight: 1.3 }}>{name}</div>
                <span style={{
                  display: "inline-flex", gap: 8, alignItems: "center",
                  fontFamily: "var(--font-sans)", fontSize: 12, letterSpacing: "0.05em",
                  color: "var(--ink-soft)", background: "var(--paper-deep)",
                  padding: "6px 12px", borderRadius: 4,
                }}>{when}</span>
              </div>

              <div className="resp-curriculum-body" style={{ fontSize: 15, lineHeight: 2, color: "var(--ink-soft)" }}>
                {body.map((p, j) => <p key={j} style={{ margin: "0 0 12px" }}>{p}</p>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
