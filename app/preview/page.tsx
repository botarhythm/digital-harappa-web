// プレビュー一覧（チューザー）— 塚ちゃんが3案を見比べるための入口
const SANS = "var(--font-sans)";
const SERIF = "var(--font-serif)";
const DISP = "var(--font-display)";

const variants = [
  {
    key: "a",
    label: "A案",
    name: "温かい編集デザイン",
    en: "Warm Editorial",
    desc: "現行サイトのブランドを磨いた案。明朝＋ディスプレイ書体、アースカラー、紙の質感。ジャーナリスティックで落ち着いた信頼感。",
    accent: "var(--terracotta)",
    swatches: ["#173040", "#c4754a", "#5a6b3f", "#f5efe4"],
  },
  {
    key: "b",
    label: "B案",
    name: "ビビッド・プレイフル",
    en: "Vivid Playful",
    desc: "明るく元気な配色、有機的な形と遊び心。親しみやすくカジュアル。「原っぱ」の子供心を前面に。幅広い層にリーチ。",
    accent: "#ff7a00",
    swatches: ["#ffd23f", "#ff6b6b", "#2ec4b6", "#3a86ff"],
  },
  {
    key: "c",
    label: "C案",
    name: "スイス・タイポグラフィック",
    en: "Swiss Typographic",
    desc: "厳格グリッド、モノクロ＋単一アクセント、ネオグロテスク書体。装飾を削ぎ落とした知的でエディトリアルな印象。",
    accent: "#e2231a",
    swatches: ["#111111", "#e2231a", "#888888", "#ffffff"],
  },
  {
    key: "d",
    label: "D案",
    name: "みんなの原っぱ",
    en: "Field of Many Hands",
    desc: "リソグラフ印刷のコミュニティ・ポスター。深い森の緑（原っぱ）を主役に、柿色のフラットインク1色をアクセント。丸ゴシックの見出し、点描＝種＝サンプリングのモチーフで「人 × 生成AI の融和」を語る。世代を超えて手を動かす、あたたかく素直な技術観。グラデーション・ガラス・装飾を排した意図的な設計。",
    accent: "#c4471f",
    swatches: ["#21402f", "#c4471f", "#f0a07a", "#f2f1ec"],
  },
];

export default function PreviewIndex() {
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh", position: "relative", zIndex: 1, padding: "80px 24px" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 16, color: "var(--terracotta)", letterSpacing: "0.1em", marginBottom: 12 }}>
          Design Direction Preview · 第2期 本募集
        </div>
        <h1 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(32px, 4vw, 48px)", color: "var(--sea-deep)", lineHeight: 1.3, margin: "0 0 16px" }}>
          トップページ デザイン4案
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.9, color: "var(--ink-soft)", maxWidth: 680, marginBottom: 12 }}>
          第1期終了後に本格始動する<strong>第2期の本募集</strong>を見据えた、全く異なる4方向のデザイン案です。
          各カードから実際のページをご覧いただけます。第1期の人物・シーン写真はダミーが入っています。
        </p>
        <p style={{ fontSize: 13, lineHeight: 1.8, color: "var(--ink-soft)", maxWidth: 680, marginBottom: 48, opacity: 0.75 }}>
          ※ これは検討用のプレビューです。本番サイト（トップページ）には反映されていません。
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {variants.map((v) => (
            <a key={v.key} href={`/preview/${v.key}`} style={{
              display: "flex", flexDirection: "column", textDecoration: "none",
              background: "var(--paper-warm)", border: "1px solid var(--line-soft)",
              borderTop: `4px solid ${v.accent}`, padding: 28, color: "inherit",
            }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 16 }}>
                <span style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 28, color: v.accent }}>{v.label}</span>
                <span style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 14, color: "var(--ink-soft)" }}>{v.en}</span>
              </div>
              <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 22, color: "var(--sea-deep)", margin: "0 0 12px", lineHeight: 1.4 }}>{v.name}</h2>
              <p style={{ fontSize: 14, lineHeight: 1.9, color: "var(--ink-soft)", margin: "0 0 20px", flex: 1 }}>{v.desc}</p>
              <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
                {v.swatches.map((c) => (
                  <span key={c} style={{ width: 28, height: 28, borderRadius: "50%", background: c, border: "1px solid rgba(0,0,0,0.08)" }} />
                ))}
              </div>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: SANS, fontSize: 14, fontWeight: 600, color: v.accent }}>
                この案を見る <span style={{ fontFamily: DISP, fontSize: 18 }}>→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
