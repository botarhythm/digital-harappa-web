// A案：既存ブランドを磨いた「温かい編集デザイン」/ 第2期 本募集版
import {
  hero, context, insight, curriculum, works, voices, guides, behind,
  specs, conditions, howToApply, cohort2, FORM_URL, BEHIND_URL, nav,
} from "../_content";

const SERIF = "var(--font-serif)";
const SANS = "var(--font-sans)";
const DISP = "var(--font-display)";

function Eyebrow({ num, label }: { num: string; label: string }) {
  return (
    <div style={{
      fontFamily: DISP, fontStyle: "italic", fontSize: 14, color: "var(--terracotta)",
      letterSpacing: "0.1em", marginBottom: 12, display: "flex", alignItems: "center", gap: 12,
    }}>
      <span style={{ width: 24, height: 1, background: "var(--terracotta)", display: "inline-block" }} />
      {num} / {label}
    </div>
  );
}

function SectionHead({ num, label, en, title }: { num: string; label: string; en: string; title: string[] }) {
  return (
    <div style={{ marginBottom: 48, maxWidth: 760 }}>
      <Eyebrow num={num} label={label} />
      <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 20, color: "var(--sea)", marginBottom: 8 }}>{en}</div>
      <h2 style={{
        fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(30px, 3.6vw, 46px)",
        lineHeight: 1.3, color: "var(--sea-deep)", margin: 0, letterSpacing: "-0.01em",
      }}>
        {title.map((t, i) => <span key={i}>{t}{i < title.length - 1 && <br />}</span>)}
      </h2>
    </div>
  );
}

export default function PreviewA() {
  return (
    <div style={{ position: "relative", zIndex: 1, background: "var(--paper)", minHeight: "100vh" }}>
      {/* Header */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        backdropFilter: "blur(12px)", background: "rgba(245, 239, 228, 0.92)",
        borderBottom: "1px solid var(--line-soft)",
      }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "14px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <a href="#top" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--sea-deep)", color: "var(--paper)", display: "grid", placeItems: "center", fontSize: 13, fontFamily: DISP }}>原</span>
            <span style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 22, color: "var(--sea-deep)", letterSpacing: "0.02em" }}>Digital Harappa Daigaku</span>
          </a>
          <div style={{ display: "flex", gap: 28, alignItems: "center", fontFamily: SANS, fontSize: 13, color: "var(--ink-soft)" }}>
            {nav.map((n) => (
              <a key={n.href} href={n.href} style={{ textDecoration: "none", color: "var(--ink-soft)" }}>{n.label}</a>
            ))}
            <a href={FORM_URL} target="_blank" rel="noopener" style={{
              background: "var(--sea-deep)", color: "var(--paper)", padding: "8px 18px", borderRadius: 999,
              fontSize: 12, letterSpacing: "0.04em", textDecoration: "none", whiteSpace: "nowrap",
            }}>第2期に申し込む</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header id="top" style={{ position: "relative", minHeight: "88vh", padding: "80px 0 120px", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px", width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 10, fontFamily: SANS, fontSize: 13,
                color: "var(--moss)", border: "1.5px solid var(--moss)", padding: "5px 14px",
                borderRadius: 999, marginBottom: 20, letterSpacing: "0.04em", fontWeight: 500,
              }}>
                {hero.badge}
                <span style={{ fontFamily: SANS, fontSize: 11, fontWeight: 600, padding: "2px 8px", background: "var(--moss)", color: "var(--paper)", borderRadius: 4, letterSpacing: "0.08em" }}>{hero.badgeSub}</span>
              </div>
              <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 22, color: "var(--sea)", marginBottom: 12 }}>{hero.tagline}</div>
              <h1 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(28px, 4vw, 54px)", lineHeight: 1.3, letterSpacing: "-0.01em", margin: "0 0 28px", color: "var(--sea-deep)" }}>
                {hero.titleLines[0]}<br />
                距離を<span style={{ position: "relative", display: "inline-block" }}>
                  ゼロにする
                  <span style={{ position: "absolute", left: -2, right: -2, bottom: 4, height: 12, background: "var(--terracotta)", opacity: 0.22, zIndex: -1, borderRadius: 2 }} />
                </span>。
              </h1>
              <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)", maxWidth: 520, marginBottom: 24 }}>{hero.lead}</p>
              <div style={{ borderLeft: "2px solid var(--terracotta)", paddingLeft: 16, margin: "0 0 36px", maxWidth: 520 }}>
                <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 13, letterSpacing: "0.1em", color: "var(--terracotta)", marginBottom: 6 }}>VIBES CODING — 私たちのステートメント</div>
                <p style={{ fontFamily: SERIF, fontSize: 16, lineHeight: 1.85, color: "var(--sea-deep)", fontWeight: 500, margin: 0, whiteSpace: "pre-line" }}>{hero.vibes}</p>
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", marginBottom: 56 }}>
                <a href={FORM_URL} target="_blank" rel="noopener" style={{
                  display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 28px",
                  background: "var(--sea-deep)", color: "var(--paper)", textDecoration: "none", borderRadius: 999,
                  fontFamily: SANS, fontSize: 14, fontWeight: 500, letterSpacing: "0.04em", border: "1px solid var(--sea-deep)",
                }}>{hero.primaryCta} <span style={{ fontFamily: DISP, fontSize: 18 }}>→</span></a>
                <a href="#works" style={{
                  display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 28px",
                  background: "transparent", color: "var(--sea-deep)", textDecoration: "none", borderRadius: 999,
                  fontFamily: SANS, fontSize: 14, fontWeight: 500, letterSpacing: "0.04em", border: "1px solid var(--line)",
                }}>{hero.secondaryCta}</a>
              </div>
              <div style={{ display: "flex", gap: 40, flexWrap: "wrap", fontFamily: SANS, fontSize: 12, color: "var(--ink-soft)", letterSpacing: "0.06em" }}>
                {hero.stats.map((s) => (
                  <div key={s.label}>
                    <strong style={{ display: "block", fontSize: 11, opacity: 0.65, marginBottom: 4, fontWeight: 400 }}>{s.label}</strong>
                    <span style={{ fontFamily: SERIF, fontSize: 15, color: "var(--ink)", letterSpacing: 0 }}>{s.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image (dummy placeholder) */}
            <div style={{ position: "relative", aspectRatio: "4/5" }}>
              <div style={{
                position: "absolute", top: -10, left: -20, width: 110, height: 110, borderRadius: "50%",
                background: "linear-gradient(135deg, var(--moss), #44502f)", color: "var(--paper)",
                display: "grid", placeItems: "center", textAlign: "center", fontFamily: DISP, fontStyle: "italic",
                lineHeight: 1.1, transform: "rotate(-8deg)", boxShadow: "0 8px 24px -8px rgba(90,107,63,0.6)", zIndex: 2,
              }}>
                <div>
                  <span style={{ fontSize: 18, display: "block", fontWeight: 600, letterSpacing: "0.05em", marginBottom: 2 }}>募集中</span>
                  <span style={{ fontSize: 10, letterSpacing: "0.08em", fontStyle: "normal", fontFamily: SANS, opacity: 0.9 }}>COHORT 02<br />OPEN</span>
                </div>
              </div>
              <div style={{ position: "absolute", inset: "0 30px 60px 0", overflow: "hidden", boxShadow: "0 30px 60px -20px rgba(23, 48, 64, 0.25)" }}>
                <img src="/images/IMG_5506.JPG" alt="第1期の様子" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div style={{ position: "absolute", width: "52%", aspectRatio: "4/3", right: 0, bottom: 0, border: "8px solid var(--paper)", boxShadow: "0 20px 40px -10px rgba(23, 48, 64, 0.3)", overflow: "hidden" }}>
                <img src="/images/DSC_0733.JPG" alt="制作の様子" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Context */}
      <section id="context" style={{ padding: "120px 0", background: "linear-gradient(180deg, var(--paper) 0%, var(--paper-warm) 100%)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <Eyebrow num="01" label="Context" />
              <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 20, color: "var(--sea)", marginBottom: 8 }}>{context.en}</div>
              <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.3, color: "var(--sea-deep)", margin: "0 0 24px", letterSpacing: "-0.01em" }}>
                {context.title[0]}<br />{context.title[1]}
              </h2>
              <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)", marginBottom: 32 }}>{context.lead}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                {context.bases.map((b, i, arr) => (
                  <div key={b.place} style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 24, paddingBottom: 24, borderBottom: i < arr.length - 1 ? "1px solid var(--line-soft)" : "none" }}>
                    <div>
                      <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 22, color: "var(--terracotta)" }}>{b.place}</div>
                      <small style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", letterSpacing: "0.1em", fontFamily: SANS, marginTop: 2 }}>{b.sub}</small>
                    </div>
                    <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: 15, lineHeight: 1.95 }}>{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1, aspectRatio: "2/3", position: "relative", overflow: "hidden", background: "var(--sea-deep)" }}>
                <img src="/images/photo-discussion.jpg" alt="逗子" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 55%, rgba(23, 48, 64, 0.6) 100%)" }} />
                <div style={{ position: "absolute", bottom: 16, left: 16, fontFamily: DISP, fontStyle: "italic", fontSize: 22, color: "var(--paper)" }}>Zushi</div>
              </div>
              <div style={{ flex: 1, aspectRatio: "2/3", position: "relative", overflow: "hidden", background: "var(--sea-deep)" }}>
                <img src="/images/DSC_0705.JPG" alt="南房総" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 55%, rgba(23, 48, 64, 0.6) 100%)" }} />
                <div style={{ position: "absolute", bottom: 16, left: 16, fontFamily: DISP, fontStyle: "italic", fontSize: 22, color: "var(--paper)" }}>Minamibousou</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insight */}
      <section style={{ padding: "120px 0", background: "var(--paper-warm)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "start" }}>
            <div>
              <Eyebrow num="02" label="Insight" />
              <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 20, color: "var(--sea)", marginBottom: 8 }}>{insight.en}</div>
              <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.3, color: "var(--sea-deep)", margin: 0, letterSpacing: "-0.01em" }}>
                {insight.title[0]}<br />{insight.title[1]}
              </h2>
            </div>
            <div>
              {insight.body.map((p, i) => (
                <p key={i} style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)", margin: "0 0 18px" }}>{p}</p>
              ))}
              <p style={{ fontSize: 18, lineHeight: 1.9, color: "var(--sea-deep)", fontWeight: 600, fontFamily: SERIF, margin: "8px 0 28px" }}>{insight.punch}</p>
              <p style={{ fontSize: 22, lineHeight: 1.8, color: "var(--sea-deep)", fontFamily: SERIF, fontWeight: 500, borderLeft: "2px solid var(--terracotta)", paddingLeft: 20, margin: 0, whiteSpace: "pre-line" }}>
                {insight.note}
                <span style={{ display: "block", fontFamily: DISP, fontStyle: "italic", fontSize: 16, color: "var(--terracotta)", marginTop: 12 }}>{insight.noteEn}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" style={{ padding: "140px 0", background: "var(--paper)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
          <SectionHead num="03" label="Curriculum" en={curriculum.en} title={curriculum.title} />
          <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)", marginTop: -32, marginBottom: 48, maxWidth: 760 }}>{curriculum.lead}</p>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: 18, left: 14, bottom: 18, width: 1, background: "repeating-linear-gradient(180deg, var(--line) 0, var(--line) 4px, transparent 4px, transparent 10px)" }} />
            {curriculum.phases.map((p, i, arr) => (
              <div key={p.num} style={{ display: "grid", gridTemplateColumns: "60px 1fr 1.4fr", gap: 32, padding: "40px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--line-soft)" : "none", alignItems: "start" }}>
                <div style={{ position: "relative", width: 32, height: 32, borderRadius: "50%", background: "var(--paper)", border: "2px solid var(--sea-deep)", display: "grid", placeItems: "center", fontFamily: DISP, fontSize: 14, fontWeight: 600, color: "var(--sea-deep)", zIndex: 1 }}>{p.num}</div>
                <div>
                  <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 15, color: "var(--terracotta)", letterSpacing: "0.04em" }}>{p.en}</div>
                  <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: "var(--sea-deep)", margin: "4px 0 12px", lineHeight: 1.3 }}>{p.name}</div>
                  <span style={{ display: "inline-flex", gap: 8, alignItems: "center", fontFamily: SANS, fontSize: 12, letterSpacing: "0.05em", color: "var(--ink-soft)", background: "var(--paper-deep)", padding: "6px 12px", borderRadius: 4 }}>{p.when}</span>
                </div>
                <div style={{ fontSize: 15, lineHeight: 2, color: "var(--ink-soft)" }}>
                  {p.body.map((b, j) => <p key={j} style={{ margin: "0 0 12px" }}>{b}</p>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Works */}
      <section id="works" style={{ padding: "140px 0", background: "var(--paper-warm)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
          <SectionHead num="04" label="Works" en="Built by Cohort 00–01." title={["第0期・第1期の", "制作物。"]} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {works.map((w) => (
              <div key={w.img} style={{ background: "var(--paper)", border: "1px solid var(--line-soft)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden", background: "var(--paper-deep)" }}>
                  <img src={w.img} alt={w.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                  <span style={{ position: "absolute", top: 10, left: 10, fontFamily: SANS, fontSize: 10, fontWeight: 600, letterSpacing: "0.06em", color: "var(--paper)", background: "var(--sea-deep)", padding: "3px 8px", borderRadius: 3 }}>{w.cohort ?? "第0期"}</span>
                </div>
                <div style={{ padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: 6 }}>
                  <h3 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 18, color: "var(--sea-deep)", lineHeight: 1.4, margin: 0 }}>{w.name}</h3>
                  <div style={{ fontFamily: SANS, fontSize: 11, color: "var(--ink-soft)", letterSpacing: "0.04em" }}>{w.by}</div>
                  <p style={{ fontSize: 13, lineHeight: 1.85, color: "var(--ink-soft)", margin: "4px 0 0" }}>{w.desc}</p>
                  <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 11, color: "var(--terracotta)", marginTop: 8 }}>{w.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voices */}
      <section id="voices" style={{ padding: "120px 0", background: "var(--paper)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
          <SectionHead num="05" label="Voices" en="From Cohort 00–01." title={["受講者の声。"]} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {voices.map((v) => (
              <div key={v.name} style={{ background: "var(--paper-warm)", border: "1px solid var(--line-soft)", padding: 36 }}>
                <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 48, color: "var(--terracotta)", lineHeight: 0.5, height: 24 }}>“</div>
                <p style={{ fontSize: 16, lineHeight: 2, color: "var(--ink)", margin: "0 0 24px" }}>{v.body}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--sea-deep)", color: "var(--paper)", display: "grid", placeItems: "center", fontFamily: DISP, fontSize: 18 }}>{v.initial}</div>
                  <div>
                    <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 15, color: "var(--sea-deep)" }}>{v.name}</div>
                    <div style={{ fontFamily: SANS, fontSize: 12, color: "var(--ink-soft)" }}>{v.meta}・<span style={{ color: "var(--terracotta)" }}>{v.cohort ?? "第0期"}</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section id="guides" style={{ padding: "140px 0", background: "var(--paper-warm)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
          <SectionHead num="06" label="Guides" en="Your Two Companions." title={["案内人。"]} />
          {guides.map((g, i, arr) => (
            <div key={g.nameEn} style={{ display: "grid", gridTemplateColumns: "0.9fr 1.4fr", gap: 56, padding: "56px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--line-soft)" : "none", alignItems: "start" }}>
              <div style={{ aspectRatio: "4/5", position: "relative", overflow: "hidden" }}>
                <img src={g.photo} alt={g.nameJp} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", bottom: 16, left: 16, background: "var(--paper)", padding: "6px 12px", fontFamily: DISP, fontStyle: "italic", fontSize: 13, color: "var(--sea-deep)", border: "1px solid var(--line)" }}>{g.badge}</div>
              </div>
              <div>
                <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 18, color: "var(--terracotta)" }}>{g.nameEn}</div>
                <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 38, color: "var(--sea-deep)", margin: "4px 0", letterSpacing: "0.02em" }}>{g.nameJp}</div>
                <div style={{ fontFamily: SANS, fontSize: 12, letterSpacing: "0.1em", color: "var(--ink-soft)", marginBottom: 24, textTransform: "uppercase" }}>{g.role}</div>
                <p style={{ fontFamily: SERIF, fontSize: 22, lineHeight: 1.6, color: "var(--sea-deep)", margin: "0 0 24px", fontWeight: 500, borderLeft: "2px solid var(--terracotta)", paddingLeft: 18 }}>{g.tagline}</p>
                <p style={{ fontSize: 15, lineHeight: 2, color: "var(--ink-soft)", margin: 0 }}>{g.bio}</p>
                <p style={{ fontFamily: SERIF, fontSize: 16, color: "var(--terracotta)", margin: "16px 0 0", fontWeight: 500 }}>“{g.quote}”</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Behind Story */}
      <section id="story" style={{ padding: "120px 0", background: "linear-gradient(180deg, var(--paper-warm) 0%, var(--paper) 100%)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 72, alignItems: "center" }}>
            <div style={{ aspectRatio: "5/6", position: "relative", overflow: "hidden", boxShadow: "0 30px 60px -20px rgba(23, 48, 64, 0.28)" }}>
              <img src="/behind/images/01-meeting-2021.jpg" alt="ふたりの原っぱ" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", bottom: 16, left: 16, fontFamily: DISP, fontStyle: "italic", fontSize: 20, color: "var(--sea-deep)", background: "rgba(245,239,228,0.88)", padding: "4px 12px" }}>since 2021</div>
            </div>
            <div>
              <Eyebrow num="08" label="Story" />
              <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 20, color: "var(--sea)", marginBottom: 8 }}>{behind.en}</div>
              <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.3, color: "var(--sea-deep)", margin: "0 0 24px", letterSpacing: "-0.01em" }}>{behind.title}</h2>
              <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)", maxWidth: 540, marginBottom: 36 }}>{behind.lead}</p>
              <a href={BEHIND_URL} style={{
                display: "inline-flex", alignItems: "center", gap: 12, padding: "16px 30px",
                background: "var(--sea-deep)", color: "var(--paper)", textDecoration: "none", borderRadius: 999,
                fontFamily: SANS, fontSize: 14, fontWeight: 500, letterSpacing: "0.04em", border: "1px solid var(--sea-deep)",
              }}>{behind.cta} <span style={{ fontFamily: DISP, fontSize: 18 }}>→</span></a>
              <p style={{ fontFamily: SERIF, fontSize: 15, lineHeight: 1.95, color: "var(--ink-soft)", margin: "28px 0 0", maxWidth: 520 }}>{behind.coda}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" style={{ background: "var(--sea-deep)", color: "var(--paper)", padding: "140px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(23,48,64,0.85), rgba(23,48,64,0.95))" }} />
        <div style={{ maxWidth: 880, margin: "0 auto", padding: "0 32px", position: "relative", zIndex: 1, textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", background: "rgba(90,107,63,0.25)", border: "1px solid rgba(120,145,85,0.5)", borderRadius: 999, color: "#bcd39a", fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", marginBottom: 24 }}>
            {cohort2.status} · COHORT 02 OPEN
          </div>
          <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 22, color: "rgba(245,239,228,0.7)", marginBottom: 12 }}>— Join Cohort 02</div>
          <h2 style={{ fontFamily: SERIF, fontSize: "clamp(30px, 4.5vw, 56px)", fontWeight: 600, margin: "0 0 24px", color: "var(--paper)", lineHeight: 1.3 }}>
            第2期（2026年9月開校）<br />募集を開始しました。
          </h2>
          <p style={{ fontSize: 16, lineHeight: 2, color: "rgba(245,239,228,0.82)", maxWidth: 640, margin: "0 auto 40px" }}>
            {cohort2.openingDate} オープニングDAY＠逗子<br />
            {cohort2.closingDate} クロージングDAY＠南房総<br />
            ご希望の方は、下記よりお申し込みください。
          </p>
          <p style={{ fontFamily: SERIF, fontSize: 17, lineHeight: 1.95, color: "var(--paper)", maxWidth: 620, margin: "0 auto 36px", fontWeight: 500 }}>{cohort2.reassure}</p>
          <div style={{ marginBottom: 64 }}>
            <a href={FORM_URL} target="_blank" rel="noopener" style={{
              display: "inline-flex", alignItems: "center", gap: 12, padding: "20px 48px",
              background: "linear-gradient(135deg, var(--terracotta), #e05e36)", color: "var(--paper)",
              textDecoration: "none", borderRadius: 999, fontFamily: SANS, fontSize: 16, fontWeight: 600,
              letterSpacing: "0.06em", boxShadow: "0 20px 40px -15px rgba(196,117,74,0.5)", border: "1px solid var(--terracotta)",
            }}>第2期に申し込む <span style={{ fontFamily: DISP, fontSize: 20 }}>→</span></a>
          </div>

          {/* Specs */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", maxWidth: 880, margin: "0 auto 24px", textAlign: "left", background: "var(--paper)", boxShadow: "0 24px 60px -24px rgba(0,0,0,0.4)" }}>
            {specs.map((s, i) => (
              <div key={s.label} style={{ padding: "30px 24px", borderRight: i < specs.length - 1 ? "1px solid var(--line-soft)" : undefined }}>
                <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 10, letterSpacing: "0.06em" }}>{s.label}</div>
                <div style={{ fontFamily: SERIF, fontSize: 19, fontWeight: 600, color: "var(--sea-deep)", marginBottom: 8, lineHeight: 1.4, whiteSpace: "nowrap" }}>{s.val}</div>
                <div style={{ fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.7, whiteSpace: "pre-line" }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Conditions + How to apply */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", maxWidth: 880, margin: "0 auto", background: "var(--paper)", boxShadow: "0 24px 60px -24px rgba(0,0,0,0.4)", textAlign: "left" }}>
            <div style={{ padding: "32px", borderRight: "1px solid var(--line-soft)" }}>
              <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 16, letterSpacing: "0.06em" }}>Requirements</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {conditions.map((c, i) => (
                  <li key={i} style={{ display: "flex", gap: 10, fontSize: 14, color: "var(--ink)", lineHeight: 1.85 }}>
                    <span style={{ color: "var(--terracotta)", flexShrink: 0, marginTop: 2, fontWeight: 600 }}>—</span>
                    <span style={{ minWidth: 0, flex: 1 }}>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ padding: "32px" }}>
              <div style={{ fontFamily: DISP, fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 16, letterSpacing: "0.06em" }}>How to Apply</div>
              <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {howToApply.map((step, i) => (
                  <li key={i} style={{ display: "flex", gap: 12, fontSize: 14, color: "var(--ink)", lineHeight: 1.85 }}>
                    <span style={{ color: "var(--terracotta)", flexShrink: 0, fontFamily: DISP, fontStyle: "italic", fontSize: 18, fontWeight: 600 }}>{i + 1}.</span>
                    <span style={{ minWidth: 0, flex: 1 }}>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "60px 0 40px", background: "var(--paper)", borderTop: "1px solid var(--line-soft)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16, fontFamily: DISP, fontStyle: "italic", fontSize: 13, color: "var(--ink-soft)" }}>
          <div style={{ fontSize: 20, color: "var(--sea-deep)" }}>Digital Harappa Daigaku</div>
          <div>© 2026 Digital Harappa Daigaku.</div>
          <div><a href={BEHIND_URL} style={{ color: "var(--ink-soft)", textDecoration: "none" }}>Behind Story — ふたりの原っぱ</a></div>
        </div>
      </footer>
    </div>
  );
}
