const voices = [
  { body: "「自分にコードなんて書けるはずがない」と思っていた。30日経って、自分が作った焙煎カルテが店頭で動いている。仕事の景色が変わった。", initial: "K", name: "かおる", role: "コーヒー焙煎士 / 南房総" },
  { body: "仲間の試行錯誤のログがDiscordに毎日流れてくるのが、何より励みだった。エラーで詰まる夜も「同じところで詰まってる人いる」という安心感。", initial: "R", name: "RYU", role: "会社員 / 逗子" },
  { body: "焚火を囲んで「作りたい世界」を語った夜が、結局このコホートで一番効いた気がする。実装は道具で、原っぱはやっぱり人の場所だった。", initial: "H", name: "ひげ", role: "定年後の起業準備中 / 南房総" },
  { body: "完璧じゃなくていい、とにかくデプロイしろ、というガクチョーの言葉に何度も背中を押された。最後にURLが残っているという事実が、今でも自信になっている。", initial: "J", name: "JACK", role: "デザイナー / 都内→逗子" },
  { body: "10歳の息子と一緒に参加した。私より息子の方が手が早くて、子どものほうがAIを素直に使える、というのは結構な発見でした。家族の会話まで変わった。", initial: "M", name: "まこと", role: "父・かいと(10)と / 逗子" },
  { body: "畑をやりながら、合間にAIと話して、夜にコードを書く。生活の中にデジタルが溶けた感じ。原っぱで遊ぶのと、画面に向かうのが、地続きになった。", initial: "M", name: "まち", role: "移住3年目 / 南房総" },
];

export default function Voices() {
  return (
    <section id="voices" style={{ padding: "140px 0", background: "var(--paper)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ marginBottom: 32, maxWidth: 760 }}>
          <div style={{
            fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 14,
            color: "var(--terracotta)", letterSpacing: "0.1em", marginBottom: 12,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ width: 24, height: 1, background: "var(--terracotta)", display: "inline-block" }} />
            05 / Voices
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 20, color: "var(--sea)", marginBottom: 8 }}>From Cohort 00.</div>
          <h2 style={{
            fontFamily: "var(--font-serif)", fontWeight: 600,
            fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.3,
            color: "var(--sea-deep)", margin: "0 0 24px", letterSpacing: "-0.01em",
          }}>
            受講者の声。
          </h2>
          <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)" }}>
            1ヶ月を走り切ったメンバーから届いた、率直な手紙のような言葉たち。
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32 }}>
          {voices.map((v) => (
            <div key={v.name + v.role} style={{
              background: "var(--paper-warm)",
              padding: 36,
              position: "relative",
              border: "1px solid var(--line-soft)",
            }}>
              <div style={{
                position: "absolute", top: 8, left: 18,
                fontFamily: "var(--font-display)", fontSize: 80,
                color: "var(--terracotta)", opacity: 0.35, lineHeight: 1,
              }}>&ldquo;</div>
              <p style={{
                position: "relative",
                fontFamily: "var(--font-serif)",
                fontSize: 16, lineHeight: 2,
                color: "var(--ink)",
                margin: "16px 0 24px",
              }}>{v.body}</p>
              <div style={{
                display: "flex", alignItems: "center", gap: 14,
                borderTop: "1px solid var(--line-soft)",
                paddingTop: 18,
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: "var(--moss)", color: "var(--paper)",
                  display: "grid", placeItems: "center",
                  fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 18,
                }}>{v.initial}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 500, color: "var(--ink)" }}>{v.name}</div>
                  <small style={{ display: "block", fontWeight: 400, color: "var(--ink-soft)", fontSize: 11, letterSpacing: "0.04em", marginTop: 2 }}>{v.role}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
