function BrowserMock({ title, lines }: { title: string; lines: React.ReactNode[] }) {
  return (
    <div style={{
      width: "86%", height: "84%",
      background: "#fff",
      borderRadius: 4,
      boxShadow: "0 12px 28px -10px rgba(23, 48, 64, 0.25)",
      overflow: "hidden",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{
        height: 18, background: "#ebe5d8",
        display: "flex", alignItems: "center", gap: 4,
        padding: "0 8px", flexShrink: 0,
      }}>
        {["#c4754a", "#d4a85c", "#8a9a6b"].map((c, i) => (
          <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: c, opacity: 0.5 }} />
        ))}
      </div>
      <div style={{
        flex: 1, padding: 14, fontSize: 9, lineHeight: 1.5, color: "var(--ink)",
        display: "flex", flexDirection: "column", gap: 6, overflow: "hidden",
      }}>
        <div style={{ fontWeight: 700, fontSize: 11, color: "var(--sea-deep)" }}>{title}</div>
        {lines}
      </div>
    </div>
  );
}

const Bar = ({ fill, color }: { fill?: boolean; color?: string }) => (
  <div style={{ height: 4, background: fill ? (color || "var(--moss)") : "var(--paper-deep)", borderRadius: 2, width: fill ? (color === "var(--terracotta)" ? "40%" : "60%") : "100%" }} />
);
const Pill = ({ label }: { label: string }) => (
  <span style={{ background: "var(--paper-deep)", padding: "2px 6px", borderRadius: 3, fontSize: 8 }}>{label}</span>
);

const works = [
  {
    tag: "Daily tool", name: "Wave Check Mini", by: "by RYU · 逗子",
    desc: "毎朝サーフィン前に欲しかった、自分のホームポイント専用の波予報ダッシュボード。気象APIをAIに繋いでもらい、自分が見たい指標だけ並べた。",
    stack: ["Next.js", "API", "Cron"],
    browser: { title: "朝の波情報ダッシュボード", lines: [
      <div key="pills" style={{ display: "flex", gap: 6 }}><Pill label="逗子" /><Pill label="5:42 AM" /></div>,
      <Bar key="b1" fill />, <Bar key="b2" fill color="var(--terracotta)" />, <Bar key="b3" />,
      <div key="txt" style={{ fontSize: 8, color: "#777" }}>本日の波高 0.8m / 風 N 2m/s</div>,
    ]},
  },
  {
    tag: "Internal app", name: "焙煎カルテ", by: "by かおる · 南房総",
    desc: "コーヒー焙煎時の温度推移とテイスティングメモを、スマホからLINEで送るだけで蓄積。後からCSV出力もできる。現場のリアル業務がそのまま動いた。",
    stack: ["LINE Bot", "GAS", "Sheets"],
    browser: { title: "焙煎ログ Bot", lines: [
      <div key="d1" style={{ fontSize: 8 }}>12/24 — Ethiopia / 中煎り</div>,
      <Bar key="b1" fill />,
      <div key="d2" style={{ fontSize: 8 }}>12/25 — Brazil / 深煎り</div>,
      <Bar key="b2" fill color="var(--terracotta)" />,
      <div key="pills" style={{ display: "flex", gap: 6 }}><Pill label="+ 新規" /><Pill label="CSV出力" /></div>,
    ]},
  },
  {
    tag: "Family", name: "うちの本棚", by: "by JACK · 逗子",
    desc: "家族みんなで一冊の読書ログを育てるアプリ。子どもがバーコードをかざすと自動で表紙が並ぶ。家庭の中に小さなデジタル文化が生まれた。",
    stack: ["Vue", "Firebase", "OpenBD"],
    browser: { title: "家族の本棚", lines: [
      <div key="pills" style={{ display: "flex", gap: 6 }}><Pill label="読了 12" /><Pill label="積読 8" /></div>,
      <div key="d1" style={{ fontSize: 8 }}>📕 風の谷のナウシカ — papa</div>,
      <div key="d2" style={{ fontSize: 8 }}>📗 もちもちの木 — 息子</div>,
      <div key="d3" style={{ fontSize: 8 }}>📘 銀河鉄道の夜 — mama</div>,
    ]},
  },
  {
    tag: "Community", name: "味噌汁ローテ", by: "by ひげ · 南房総",
    desc: "仲間内で「今夜の味噌汁」を順番に作って、レシピと写真を共有する小さなSNS。日常の中に共同体を仕込む装置。",
    stack: ["Astro", "Supabase"],
    browser: { title: "お味噌汁シェアハウス", lines: [
      <div key="d1" style={{ fontSize: 8 }}>今夜の当番: ひげさん</div>,
      <Bar key="b1" fill />,
      <div key="d2" style={{ fontSize: 8 }}>具材: 大根 · 油揚げ · 三つ葉</div>,
      <div key="pills" style={{ display: "flex", gap: 6 }}><Pill label="参加4" /><Pill label="明日: ぽよのり" /></div>,
    ]},
  },
  {
    tag: "Kids", name: "じゆうけんきゅうくん", by: "by かいと (10) · 逗子",
    desc: "「自由研究、毎年めんどくさい」から生まれた。仮説 → 観察 → 写真 → 結論を順番に書くだけのシンプルなWebアプリ。最年少受講者の作品。",
    stack: ["HTML", "Claude"],
    browser: { title: "小学生の自由研究 v0.1", lines: [
      <div key="d1" style={{ fontSize: 8 }}>テーマ: 庭の蟻の行列</div>,
      <Bar key="b1" fill color="var(--terracotta)" />,
      <div key="d2" style={{ fontSize: 8 }}>📷 写真 14枚 / 観察 7日目</div>,
      <div key="pills" style={{ display: "flex", gap: 6 }}><Pill label="仮説" /><Pill label="記録" /></div>,
    ]},
  },
  {
    tag: "Local", name: "畑こよみ", by: "by まち · 南房総",
    desc: "家庭菜園の作業ログ。AIに前年データを読ませて「今週やること」をプッシュ通知してくれる。アナログ農作業をデジタルが追走する小さな実装。",
    stack: ["SvelteKit", "OpenAI"],
    browser: { title: "畑のお手入れカレンダー", lines: [
      <div key="pills" style={{ display: "flex", gap: 6 }}><Pill label="5月" /><Pill label="トマト · ナス" /></div>,
      <div key="d1" style={{ fontSize: 8 }}>⚑ 来週: 追肥 / 雨除け</div>,
      <Bar key="b1" fill />,
      <div key="d2" style={{ fontSize: 8 }}>前年比 収量 +18%</div>,
    ]},
  },
];

export default function Works() {
  return (
    <section id="works" style={{ background: "var(--paper-warm)", padding: "140px 0" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ marginBottom: 40, maxWidth: 760 }}>
          <div style={{
            fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 14,
            color: "var(--terracotta)", letterSpacing: "0.1em", marginBottom: 12,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ width: 24, height: 1, background: "var(--terracotta)", display: "inline-block" }} />
            04 / Works
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 20, color: "var(--sea)", marginBottom: 8 }}>Built by Cohort 00.</div>
          <h2 style={{
            fontFamily: "var(--font-serif)", fontWeight: 600,
            fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.3,
            color: "var(--sea-deep)", margin: "0 0 24px", letterSpacing: "-0.01em",
          }}>
            第0期の<br />受講者制作物。
          </h2>
          <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)" }}>
            非エンジニアの参加者が、AIと対話しながら1ヶ月で動かしたプロダクトたち。<br />
            完成度ではなく「URLを生み出した事実」が、ここに残っています。
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 32,
        }}>
          {works.map((w) => (
            <div key={w.name} style={{
              background: "var(--paper)",
              border: "1px solid var(--line-soft)",
              overflow: "hidden",
              display: "flex", flexDirection: "column",
            }}>
              {/* Screenshot area */}
              <div style={{
                aspectRatio: "16/10",
                background: "var(--paper-deep)",
                position: "relative",
                overflow: "hidden",
                borderBottom: "1px solid var(--line-soft)",
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  display: "grid", placeItems: "center",
                  background: "linear-gradient(135deg, var(--paper) 0%, var(--paper-deep) 100%)",
                }}>
                  <BrowserMock title={w.browser.title} lines={w.browser.lines} />
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: 24, flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--terracotta)" }}>{w.tag}</div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: 19, color: "var(--sea-deep)", lineHeight: 1.4, margin: 0 }}>{w.name}</h3>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "var(--ink-soft)", letterSpacing: "0.04em" }}>{w.by}</div>
                <p style={{ fontSize: 13, lineHeight: 1.85, color: "var(--ink-soft)", margin: "4px 0 0" }}>{w.desc}</p>
                <div style={{
                  display: "flex", gap: 6, flexWrap: "wrap",
                  marginTop: "auto", paddingTop: 14,
                  borderTop: "1px dashed var(--line-soft)",
                }}>
                  {w.stack.map((s) => (
                    <span key={s} style={{
                      fontFamily: "var(--font-mono)", fontSize: 10,
                      color: "var(--moss)", background: "rgba(90, 107, 63, 0.08)",
                      padding: "3px 8px", borderRadius: 3,
                    }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
