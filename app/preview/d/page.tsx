// D案（改）：「みんなの原っぱ / Field of Many Hands」第2期 本募集版
// ───────────────────────────────────────────────────────────────────────────
// コンセプト: リソグラフ印刷のコミュニティ・ポスター。深い森の緑（原っぱ）を主役に、
// 柿色のフラットインク1色をアクセント。グラデーション・ガラス・mono ラベル・連番
// エイブロウは一切使わない。「人 × 生成AI の融和」は、点描（種＝サンプリング）の
// モチーフと写真とコピーで語る。書体は丸ゴシック Zen Maru Gothic（共同体的）。
// 連番（01/02/03・1-5）は「順序のあるカリキュラムと申込手順」だけに使う＝意味がある。
import {
  hero, context, insight, curriculum, works, voices, guides, behind,
  specs, conditions, howToApply, cohort2, FORM_URL, BEHIND_URL, nav,
} from "../_content";

// 案内人写真の顔合わせ（被写体ごとに焦点位置とズーム量を個別調整し、
// 顔の大きさ・高さを2枚で揃える）。キーは photo パス。
const FACE: Record<string, { pos: string; scale: number }> = {
  "/images/nobuaki_motozawa.jpg": { pos: "50% 0%", scale: 1.1 },    // 元沢: 頭上の余白をさらに広げ顔を下げる（塚越と合わせる）
  "/images/83282432bdcaa2c8.jpg": { pos: "52% 30%", scale: 1.5 },   // 塚越: 引きの構図→寄せて顔を拡大・上げる
};

const DISP = "'Zen Maru Gothic', var(--font-sans)"; // 丸ゴシック（見出し）
const BODY = "'Zen Kaku Gothic New', var(--font-sans)"; // 本文・UI
const SERIF = "var(--font-serif)"; // 内省的な引用のみ

// スコープ・トークン（globals は触らず .d2 内で完結）
const C = {
  forest: "#21402f",
  forestDeep: "#152a1f",
  chalk: "#f2f1ec",
  chalk2: "#e9e7df",
  ink: "#19211c",
  inkSoft: "#465049",
  coral: "#c4471f", // 柿色・塗り（ボタン/チップ/円）— 文字は白を載せる
  coralInk: "#b8431f", // チョーク地に乗る柿色テキスト（AA: 4.8）
  coralLit: "#f0a07a", // フォレスト地に乗る柿色テキスト/アクセント（明るく）
  cream: "#f3ecdc",
  creamSoft: "rgba(243,236,220,0.74)",
  line: "rgba(25,33,28,0.14)",
  lineCream: "rgba(243,236,220,0.22)",
};

const CSS = `
.d2 *{ box-sizing:border-box; }
.d2{ --ink:${C.ink}; background:${C.chalk}; color:${C.ink}; font-family:${BODY}; -webkit-font-smoothing:antialiased; }
.d2 ::selection{ background:${C.coral}; color:${C.cream}; }
.d2 h1,.d2 h2,.d2 h3{ font-family:${DISP}; font-weight:900; letter-spacing:-0.01em; text-wrap:balance; margin:0; }
.d2 p{ text-wrap:pretty; }
.d2 a{ color:inherit; }
.d2 .wrap{ max-width:1200px; margin:0 auto; padding:0 24px; }
.d2 .seed-list{ list-style:none; margin:0; padding:0; }
.d2 .seed-list li{ position:relative; padding-left:26px; }
.d2 .seed-list li::before{ content:""; position:absolute; left:4px; top:0.62em; width:9px; height:9px; border-radius:50%; background:${C.coralLit}; }
.d2 .lnk{ text-decoration:none; transition:color .18s ease; }
.d2 .lnk:hover{ color:${C.coral}; }
.d2 .btn{ display:inline-flex; align-items:center; gap:.6em; font-family:${BODY}; font-weight:700; text-decoration:none;
  border-radius:999px; transition:transform .2s cubic-bezier(.2,.8,.2,1), background-color .2s ease, color .2s ease; }
.d2 .btn:hover{ transform:translateY(-2px); }
.d2 .btn-coral{ background:${C.coral}; color:#fff; padding:15px 28px; }
.d2 .btn-coral:hover{ background:#a83c19; }
.d2 .btn-out{ border:1.5px solid currentColor; padding:13.5px 26px; }
.d2 a:focus-visible,.d2 button:focus-visible{ outline:3px solid ${C.coral}; outline-offset:3px; border-radius:6px; }
.d2 .reveal{ animation:d2rise .7s cubic-bezier(.2,.8,.2,1) both; }
.d2 .seed-load circle{ animation:d2seed .6s cubic-bezier(.2,.8,.2,1) both; }
@keyframes d2rise{ from{ opacity:0; transform:translateY(16px) } to{ opacity:1; transform:none } }
@keyframes d2seed{ from{ opacity:0; transform:scale(.2) } to{ opacity:1; transform:none } }
@media (max-width:920px){
  .d2 .hero-grid{ grid-template-columns:1fr !important; }
  .d2 .hero-photo{ min-height:300px !important; }
  .d2 .two-col{ grid-template-columns:1fr !important; }
  .d2 .shores{ grid-template-columns:1fr 1fr !important; }
  .d2 .phases{ grid-template-columns:1fr !important; }
  .d2 .phase-line{ display:none !important; }
  .d2 .nav-links{ display:none !important; }
}
@media (prefers-reduced-motion: reduce){
  .d2 .reveal,.d2 .seed-load circle{ animation:none !important; }
  .d2 .btn:hover{ transform:none; }
}
`;

// 点描フィールド（種＝個 × サンプリング格子）：森の中に柿色・乳白の種が散る
function SeedField({ rows = 5, cols = 26, color = C.coral, sub = "rgba(243,236,220,0.5)", h = 120, load = false }:
  { rows?: number; cols?: number; color?: string; sub?: string; h?: number; load?: boolean }) {
  const w = 1000;
  const dots: { x: number; y: number; r: number; c: string; d: number }[] = [];
  let n = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // 横は等間隔、縦は下に向かうほど密に（地面＝原っぱの土）
      const jx = ((r * 7 + c * 13) % 5) - 2;
      const jy = ((c * 11 + r * 5) % 5) - 2;
      const x = (c + 0.5) * (w / cols) + jx * 3;
      const y = (r + 0.5) * (h / rows) + jy * 2;
      const isAccent = (r * cols + c) % 7 === 0;
      dots.push({ x, y, r: isAccent ? 5 : 3, c: isAccent ? color : sub, d: (n % 14) * 0.04 });
      n++;
    }
  }
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none" aria-hidden
      className={load ? "seed-load" : undefined} style={{ display: "block" }}>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c} style={load ? { animationDelay: `${d.d}s` } : undefined} />
      ))}
    </svg>
  );
}

// セクション見出し（エイブロウ無し・連番無し・罫線無し）
function Head({ kicker, title, sub, onDark = false }:
  { kicker: string; title: React.ReactNode; sub?: string; onDark?: boolean }) {
  return (
    <div style={{ maxWidth: 760 }}>
      <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 14, color: onDark ? C.coralLit : C.coralInk, marginBottom: 14 }}>
        {kicker}
      </div>
      <h2 style={{ fontSize: "clamp(30px, 4.2vw, 52px)", lineHeight: 1.18, color: onDark ? C.cream : C.ink }}>{title}</h2>
      {sub && <p style={{ fontSize: 17, lineHeight: 1.95, color: onDark ? C.creamSoft : C.inkSoft, margin: "20px 0 0", maxWidth: 620 }}>{sub}</p>}
    </div>
  );
}

export default function PreviewD() {
  return (
    <div className="d2" style={{ position: "relative", zIndex: 1 }}>
      {/* React 19 が <link rel=stylesheet> を head に巻き上げる（このルートのみ） */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700;900&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap" />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* ===== Nav ===== */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: C.forest, color: C.cream, borderBottom: `1px solid ${C.lineCream}` }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, gap: 20 }}>
          <a href="#top" className="lnk" style={{ display: "flex", alignItems: "center", gap: 11, textDecoration: "none" }}>
            <span style={{ width: 30, height: 30, borderRadius: "50%", background: C.coral, color: C.cream, display: "grid", placeItems: "center", fontFamily: DISP, fontWeight: 900, fontSize: 14 }}>原</span>
            <span style={{ fontFamily: DISP, fontWeight: 700, fontSize: 17 }}>デジタル原っぱ大学</span>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div className="nav-links" style={{ display: "flex", gap: 22, fontFamily: BODY, fontSize: 14, color: C.creamSoft }}>
              {nav.map((n) => <a key={n.href} href={n.href} className="lnk" style={{ textDecoration: "none" }}>{n.label}</a>)}
            </div>
            <a href={FORM_URL} target="_blank" rel="noopener" className="btn btn-coral" style={{ padding: "9px 18px", fontSize: 13 }}>申し込む</a>
          </div>
        </div>
      </nav>

      {/* ===== Hero（森にドレンチ・写真と点描の地平線） ===== */}
      <header id="top" style={{ background: C.forest, color: C.cream, position: "relative", overflow: "hidden" }}>
        <div className="wrap" style={{ paddingTop: 0 }}>
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 0, alignItems: "stretch" }}>
            <div className="reveal" style={{ padding: "72px 48px 84px 0" }}>
              <div style={{ display: "inline-block", background: C.coral, color: "#fff", fontFamily: BODY, fontWeight: 700, fontSize: 13, padding: "6px 14px", borderRadius: 999, marginBottom: 24 }}>
                {hero.badge}・2026年9月開校
              </div>
              <h1 style={{ fontSize: "clamp(33px, 4.6vw, 58px)", lineHeight: 1.18, color: C.cream, wordBreak: "keep-all", overflowWrap: "normal" }}>
                {hero.titleLines[0]}<br /><span style={{ whiteSpace: "nowrap" }}>距離を<span style={{ color: C.coralLit }}>ゼロにする</span>。</span>
              </h1>
              <p style={{ fontSize: 17.5, lineHeight: 1.95, color: C.creamSoft, maxWidth: 480, margin: "26px 0 0" }}>{hero.lead}</p>

              {/* VIBES ステートメント：カードでなく、種ひとつ＋手書き的引用 */}
              <div style={{ display: "flex", gap: 16, margin: "32px 0 0", maxWidth: 500 }}>
                <span style={{ flexShrink: 0, width: 12, height: 12, borderRadius: "50%", background: C.coral, marginTop: 12 }} />
                <p style={{ fontFamily: SERIF, fontSize: 17, lineHeight: 1.9, color: C.cream, margin: 0, whiteSpace: "pre-line" }}>{hero.vibes}</p>
              </div>

              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", margin: "36px 0 0" }}>
                <a href={FORM_URL} target="_blank" rel="noopener" className="btn btn-coral">{hero.primaryCta} <span aria-hidden>→</span></a>
                <a href="#works" className="btn btn-out" style={{ color: C.cream }}>{hero.secondaryCta}</a>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 0, margin: "48px 0 0", borderTop: `1px solid ${C.lineCream}`, paddingTop: 24 }}>
                {hero.stats.map((s, i) => (
                  <div key={s.label} style={{ paddingRight: 28, marginRight: 28, borderRight: i < hero.stats.length - 1 ? `1px solid ${C.lineCream}` : "none" }}>
                    <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 12, color: C.creamSoft, marginBottom: 5 }}>{s.label}</div>
                    <div style={{ fontFamily: DISP, fontWeight: 700, fontSize: 15, color: C.cream }}>{s.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 決定的な1枚（コミュニティ） */}
            <div className="hero-photo" style={{ position: "relative", margin: "0 -24px 0 0", minHeight: 540, overflow: "hidden" }}>
              <img src="/images/photo-coding-circle.jpg" alt="逗子の和室で、世代の違うメンバーがノートパソコンを囲んで手を動かす第1期の様子"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, ${C.forest} 0%, rgba(33,64,47,0) 22%)` }} />
            </div>
          </div>
        </div>
        {/* 地平線の点描：原っぱの土＝サンプリングの格子 */}
        <div style={{ background: C.forestDeep }}>
          <SeedField rows={4} cols={30} color={C.coral} sub="rgba(243,236,220,0.42)" h={96} load />
        </div>
      </header>

      {/* ===== Context（2つの拠点、1つの海：二つの岸） ===== */}
      <section id="context" style={{ background: C.chalk, padding: "104px 0" }}>
        <div className="wrap">
          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 64, alignItems: "center" }}>
            <div>
              <Head kicker={context.en} title={<>{context.title[0]}<br />{context.title[1]}</>} sub={context.lead} />
              <div style={{ margin: "36px 0 0", display: "flex", flexDirection: "column", gap: 22 }}>
                {context.bases.map((b) => (
                  <div key={b.place} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 18, alignItems: "baseline" }}>
                    <div style={{ minWidth: 96 }}>
                      <div style={{ fontFamily: DISP, fontWeight: 900, fontSize: 20, color: C.ink }}>{b.place}</div>
                      <div style={{ fontFamily: BODY, fontSize: 12, color: C.inkSoft, marginTop: 2 }}>{b.sub}</div>
                    </div>
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.9, color: C.inkSoft }}>{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* 二つの岸＋潮（点描） */}
            <div>
              <div className="shores" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                {[{ img: "/images/photo-discussion.jpg", cap: "逗子", en: "Zushi" }, { img: "/images/DSC_0705.JPG", cap: "南房総", en: "Minamiboso" }].map((m) => (
                  <figure key={m.cap} style={{ margin: 0 }}>
                    <div style={{ aspectRatio: "4/5", overflow: "hidden", borderRadius: 4 }}>
                      <img src={m.img} alt={`${m.cap}の活動風景`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    </div>
                    <figcaption style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 10 }}>
                      <span style={{ fontFamily: DISP, fontWeight: 700, fontSize: 16, color: C.ink }}>{m.cap}</span>
                      <span style={{ fontFamily: BODY, fontSize: 12, color: C.inkSoft }}>{m.en}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div style={{ margin: "8px -6px 0", opacity: 0.9 }}>
                <SeedField rows={2} cols={34} color={C.coral} sub="rgba(25,33,28,0.18)" h={40} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Insight（大きな問い・引用） ===== */}
      <section style={{ background: C.chalk2, padding: "104px 0" }}>
        <div className="wrap">
          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 56, alignItems: "start" }}>
            <Head kicker={insight.en} title={<>{insight.title[0]}<br />{insight.title[1]}</>} />
            <div>
              {insight.body.map((p, i) => (
                <p key={i} style={{ fontSize: 17, lineHeight: 1.95, color: C.inkSoft, margin: "0 0 16px" }}>{p}</p>
              ))}
              <p style={{ fontFamily: DISP, fontWeight: 700, fontSize: "clamp(22px,2.6vw,30px)", lineHeight: 1.45, color: C.coralInk, margin: "20px 0 28px" }}>{insight.punch}</p>
              <div style={{ display: "flex", gap: 16 }}>
                <span style={{ flexShrink: 0, width: 11, height: 11, borderRadius: "50%", background: C.coral, marginTop: 12 }} />
                <p style={{ fontFamily: SERIF, fontSize: 18, lineHeight: 1.9, color: C.ink, margin: 0, whiteSpace: "pre-line" }}>
                  {insight.note}
                  <span style={{ display: "block", fontFamily: BODY, fontSize: 14, color: C.inkSoft, marginTop: 12 }}>{insight.noteEn}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Curriculum（本物の3段階＝連番が意味を持つ。点描の小道で繋ぐ） ===== */}
      <section id="curriculum" style={{ background: C.forest, color: C.cream, padding: "104px 0" }}>
        <div className="wrap">
          <Head kicker={curriculum.en} title={<>{curriculum.title[0]}<br />{curriculum.title[1]}</>} sub={curriculum.lead} onDark />
          <div style={{ position: "relative", marginTop: 56 }}>
            {/* 月を貫く点描の小道 */}
            <div className="phase-line" style={{ position: "absolute", top: 26, left: "14%", right: "14%", zIndex: 0 }} aria-hidden>
              <SeedField rows={1} cols={40} color={C.coral} sub="rgba(243,236,220,0.3)" h={14} />
            </div>
            <ol className="phases" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 36, position: "relative", zIndex: 1 }}>
              {curriculum.phases.map((p) => (
                <li key={p.num}>
                  <div style={{ width: 52, height: 52, borderRadius: "50%", background: C.coral, color: "#fff", display: "grid", placeItems: "center", fontFamily: DISP, fontWeight: 900, fontSize: 20, marginBottom: 20 }}>{p.num}</div>
                  <h3 style={{ fontSize: 24, color: C.cream, marginBottom: 8 }}>{p.name}</h3>
                  <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 13, color: C.coralLit, marginBottom: 16 }}>{p.when}</div>
                  {p.body.map((b, j) => (
                    <p key={j} style={{ fontSize: 14.5, lineHeight: 1.9, color: C.creamSoft, margin: "0 0 12px" }}>{b}</p>
                  ))}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ===== Works（ギャラリー＝カードが正解の場面） ===== */}
      <section id="works" style={{ background: C.chalk, padding: "104px 0" }}>
        <div className="wrap">
          <Head kicker="Built by Cohort 00–01" title="みんなが、つくったもの。" />
          <div style={{ marginTop: 44, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 28 }}>
            {works.map((w) => (
              <article key={w.img}>
                <div style={{ position: "relative", aspectRatio: "4/5", overflow: "hidden", borderRadius: 4, background: C.chalk2 }}>
                  <img src={w.img} alt={`${w.name}（${w.by}）の画面`} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
                  <span style={{ position: "absolute", top: 10, left: 10, fontFamily: BODY, fontWeight: 700, fontSize: 11, color: "#fff", background: C.coral, padding: "3px 9px", borderRadius: 999 }}>{w.cohort ?? "第0期"}</span>
                </div>
                <h3 style={{ fontSize: 18, color: C.ink, margin: "16px 0 4px" }}>{w.name}</h3>
                <div style={{ fontFamily: BODY, fontSize: 12, color: C.coralInk, marginBottom: 8 }}>{w.by}</div>
                <p style={{ fontSize: 13.5, lineHeight: 1.85, color: C.inkSoft, margin: 0 }}>{w.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Voices（大きな引用） ===== */}
      <section id="voices" style={{ background: C.chalk2, padding: "104px 0" }}>
        <div className="wrap">
          <Head kicker="From Cohort 00–01" title="受講者の声。" />
          <div className="two-col" style={{ marginTop: 44, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
            {voices.map((v) => (
              <figure key={v.name} style={{ margin: 0 }}>
                <div aria-hidden style={{ fontFamily: DISP, fontWeight: 900, fontSize: 56, color: C.coral, lineHeight: 0.7, height: 34 }}>“</div>
                <blockquote style={{ margin: 0 }}>
                  <p style={{ fontFamily: SERIF, fontSize: 19, lineHeight: 1.9, color: C.ink, margin: "0 0 22px" }}>{v.body}</p>
                </blockquote>
                <figcaption style={{ display: "flex", alignItems: "center", gap: 13 }}>
                  <span style={{ width: 40, height: 40, borderRadius: "50%", background: C.forest, color: C.cream, display: "grid", placeItems: "center", fontFamily: DISP, fontWeight: 700, fontSize: 17 }}>{v.initial}</span>
                  <span>
                    <h3 style={{ fontSize: 15, color: C.ink }}>{v.name}</h3>
                    <span style={{ fontFamily: BODY, fontSize: 12, color: C.inkSoft }}>{v.meta}・{v.cohort ?? "第0期"}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Guides（人物のエディトリアル・プロフィール） ===== */}
      <section id="guides" style={{ background: C.chalk, padding: "104px 0" }}>
        <div className="wrap">
          <Head kicker="Your Two Companions" title="先生はいない。隣で手を動かす、ふたり。" />
          <div className="two-col" style={{ marginTop: 48, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
            {guides.map((g) => {
              const f = FACE[g.photo] ?? { pos: "50% 30%", scale: 1 };
              return (
              <article key={g.nameEn}>
                <div style={{ position: "relative", aspectRatio: "3/2", overflow: "hidden", borderRadius: 4 }}>
                  <img src={g.photo} alt={`${g.nameJp}の写真`} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: f.pos, transform: `scale(${f.scale})`, transformOrigin: f.pos, display: "block" }} />
                  <span style={{ position: "absolute", bottom: 12, left: 12, fontFamily: BODY, fontWeight: 700, fontSize: 12, color: C.cream, background: C.forest, padding: "5px 12px", borderRadius: 999 }}>{g.badge}</span>
                </div>
                <h3 style={{ fontSize: 28, color: C.ink, margin: "20px 0 4px" }}>{g.nameJp}</h3>
                <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 13, color: C.coralInk, marginBottom: 16 }}>{g.role}</div>
                <p style={{ fontFamily: SERIF, fontSize: 18, lineHeight: 1.6, color: C.ink, margin: "0 0 16px" }}>{g.tagline}</p>
                <p style={{ fontSize: 14.5, lineHeight: 1.9, color: C.inkSoft, margin: 0 }}>{g.bio}</p>
                <p style={{ fontSize: 14.5, lineHeight: 1.8, color: C.coralInk, margin: "14px 0 0", fontWeight: 500 }}>「{g.quote}」</p>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Story（夕暮れの森・ビハインド） ===== */}
      <section id="story" style={{ background: C.forestDeep, color: C.cream, padding: "104px 0" }}>
        <div className="wrap">
          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 56, alignItems: "center" }}>
            <div style={{ aspectRatio: "4/3", overflow: "hidden", borderRadius: 4 }}>
              <img src="/behind/images/01-meeting-2021.jpg" alt="2021年、逗子と南房総のふたりが出会った頃の写真" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div>
              <Head kicker={behind.en} title={behind.title} onDark />
              <p style={{ fontSize: 17, lineHeight: 1.95, color: C.creamSoft, maxWidth: 520, margin: "20px 0 28px" }}>{behind.lead}</p>
              <a href={BEHIND_URL} className="btn btn-out" style={{ color: C.cream }}>{behind.cta} <span aria-hidden>→</span></a>
              <p style={{ fontFamily: SERIF, fontSize: 16, lineHeight: 1.9, color: C.creamSoft, margin: "28px 0 0", maxWidth: 500 }}>{behind.coda}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Apply（森にドレンチ＝焚火の夕暮れ。表は罫線で素直に） ===== */}
      <section id="apply" style={{ background: C.forest, color: C.cream, padding: "104px 0", position: "relative", overflow: "hidden" }}>
        <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 720 }}>
            <div style={{ display: "inline-block", background: C.coral, color: "#fff", fontFamily: BODY, fontWeight: 700, fontSize: 13, padding: "6px 14px", borderRadius: 999, marginBottom: 22 }}>{cohort2.status}</div>
            <h2 style={{ fontSize: "clamp(30px,4.4vw,54px)", lineHeight: 1.18, color: C.cream }}>
              第2期、いっしょに<br />はじめませんか。
            </h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.95, color: C.creamSoft, margin: "22px 0 0", maxWidth: 560 }}>
              {cohort2.openingDate} オープニング＠逗子 ／ {cohort2.closingDate} クロージング＠南房総。
            </p>
            <p style={{ fontFamily: SERIF, fontSize: 18, lineHeight: 1.9, color: C.cream, margin: "20px 0 32px", maxWidth: 560 }}>{cohort2.reassure}</p>
            <a href={FORM_URL} target="_blank" rel="noopener" className="btn btn-coral" style={{ padding: "18px 40px", fontSize: 16 }}>{hero.primaryCta} <span aria-hidden>→</span></a>
          </div>

          {/* 募集要項：罫線テーブル（ガラスでなく素直に） */}
          <dl style={{ margin: "56px 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 0, borderTop: `1px solid ${C.lineCream}` }}>
            {specs.map((s) => (
              <div key={s.label} style={{ padding: "24px 24px 24px 0", borderBottom: `1px solid ${C.lineCream}` }}>
                <dt style={{ fontFamily: BODY, fontWeight: 700, fontSize: 12, color: C.coralLit, marginBottom: 10 }}>{s.label}</dt>
                <dd style={{ margin: 0, fontFamily: DISP, fontWeight: 700, fontSize: 20, color: C.cream, lineHeight: 1.35 }}>{s.val}
                  <span style={{ display: "block", fontFamily: BODY, fontWeight: 400, fontSize: 12.5, color: C.creamSoft, lineHeight: 1.7, marginTop: 6, whiteSpace: "pre-line" }}>{s.sub}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="two-col" style={{ marginTop: 40, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
            <div>
              <h3 style={{ fontSize: 18, color: C.cream, marginBottom: 18 }}>こんな方へ</h3>
              <ul className="seed-list" style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                {conditions.map((c, i) => <li key={i} style={{ fontSize: 14.5, lineHeight: 1.8, color: C.creamSoft }}>{c}</li>)}
              </ul>
            </div>
            <div>
              <h3 style={{ fontSize: 18, color: C.cream, marginBottom: 18 }}>申し込みの流れ</h3>
              <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 13 }}>
                {howToApply.map((step, i) => (
                  <li key={i} style={{ display: "flex", gap: 13, fontSize: 14.5, lineHeight: 1.8, color: C.creamSoft }}>
                    <span style={{ flexShrink: 0, fontFamily: DISP, fontWeight: 900, fontSize: 15, color: C.coralLit, minWidth: 18 }}>{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer style={{ background: C.forestDeep, color: C.creamSoft, padding: "40px 0" }}>
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
          <span style={{ fontFamily: DISP, fontWeight: 700, fontSize: 17, color: C.cream }}>デジタル原っぱ大学</span>
          <span style={{ fontFamily: BODY, fontSize: 12 }}>© 2026 Digital Harappa Daigaku</span>
          <a href={BEHIND_URL} className="lnk" style={{ fontFamily: BODY, fontSize: 13, textDecoration: "none" }}>ふたりの原っぱ — Behind Story</a>
        </div>
      </footer>
    </div>
  );
}
