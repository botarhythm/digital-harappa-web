import {
  hero,
  context,
  insight,
  curriculum,
  works,
  voices,
  guides,
  behind,
  specs,
  conditions,
  howToApply,
  cohort2,
  FORM_URL,
  BEHIND_URL,
  nav,
} from "../_content";

// =============================================================================
// C案 — スイス・タイポグラフィック (Swiss International Typographic Style)
// モノクロ + 単一アクセント(レッド) / ネオグロテスク / 厳格なグリッド / ヘアライン罫
// =============================================================================

const INK = "#111111";
const PAPER = "#ffffff";
const RED = "#E2231A";
const GRAY = "#6b6b6b";
const LINE = "#d8d8d8";
const FILL = "#f1f1f1";

const SANS =
  '"Helvetica Neue", Arial, "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif';

const MAXW = 1280;

const label: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  fontWeight: 700,
  color: INK,
};

const hairline: React.CSSProperties = {
  borderTop: `1px solid ${INK}`,
};

const container: React.CSSProperties = {
  maxWidth: MAXW,
  margin: "0 auto",
  padding: "0 40px",
  boxSizing: "border-box",
  width: "100%",
};

// セクション番号 + タイトルのインデックスヘッダ
function SectionIndex({
  num,
  en,
  jp,
}: {
  num: string;
  en: string;
  jp: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "120px 1fr",
        gap: 32,
        alignItems: "start",
        borderTop: `2px solid ${INK}`,
        paddingTop: 18,
        marginBottom: 48,
      }}
    >
      <div
        style={{
          fontSize: 56,
          lineHeight: 0.9,
          fontWeight: 700,
          color: RED,
          letterSpacing: "-0.02em",
        }}
      >
        {num}
      </div>
      <div>
        <div style={{ ...label, color: GRAY, marginBottom: 10 }}>{en}</div>
        <h2
          style={{
            margin: 0,
            fontSize: 34,
            lineHeight: 1.1,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: INK,
          }}
        >
          {jp}
        </h2>
      </div>
    </div>
  );
}

export default function PreviewC() {
  return (
    <div
      style={{
        background: PAPER,
        color: INK,
        position: "relative",
        zIndex: 1,
        minHeight: "100vh",
        fontFamily: SANS,
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* ===================== HEADER NAV ===================== */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: PAPER,
          borderBottom: `1px solid ${INK}`,
        }}
      >
        <div
          style={{
            ...container,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 64,
          }}
        >
          <a
            href="#top"
            style={{
              textDecoration: "none",
              color: INK,
              display: "flex",
              alignItems: "baseline",
              gap: 10,
            }}
          >
            <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em" }}>
              DIGITAL HARAPPA DAIGAKU
            </span>
            <span style={{ ...label, fontSize: 9, color: RED }}>C</span>
          </a>

          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: 26,
            }}
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                style={{
                  ...label,
                  fontSize: 10,
                  fontWeight: 700,
                  color: INK,
                  textDecoration: "none",
                }}
              >
                {n.label}
              </a>
            ))}
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener"
              style={{
                ...label,
                fontSize: 10,
                color: PAPER,
                background: RED,
                textDecoration: "none",
                padding: "10px 16px",
              }}
            >
              Apply
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ===================== HERO ===================== */}
        <section style={{ borderBottom: `1px solid ${INK}` }}>
          <div style={{ ...container, paddingTop: 56, paddingBottom: 56 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
                gap: 48,
                alignItems: "start",
              }}
            >
              {/* left column */}
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    border: `1px solid ${INK}`,
                    padding: "6px 12px",
                    marginBottom: 32,
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      background: RED,
                      display: "inline-block",
                    }}
                  />
                  <span style={{ ...label, fontSize: 10 }}>{hero.badge}</span>
                  <span style={{ ...label, fontSize: 10, color: GRAY, fontWeight: 400 }}>
                    {hero.badgeSub}
                  </span>
                </div>

                <div style={{ ...label, color: GRAY, marginBottom: 20, fontWeight: 400 }}>
                  {hero.tagline}
                </div>

                <h1
                  style={{
                    margin: 0,
                    fontSize: 72,
                    lineHeight: 1.02,
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {hero.titleLines.map((ln, i) => (
                    <span key={i} style={{ display: "block" }}>
                      {ln}
                    </span>
                  ))}
                </h1>

                <p
                  style={{
                    maxWidth: 520,
                    marginTop: 28,
                    marginBottom: 0,
                    fontSize: 15,
                    lineHeight: 1.8,
                    color: "#333",
                  }}
                >
                  {hero.lead}
                </p>

                <div style={{ maxWidth: 520, marginTop: 24, paddingLeft: 18, borderLeft: `3px solid ${RED}` }}>
                  <div style={{ ...label, fontSize: 10, color: RED, marginBottom: 8 }}>
                    VIBES CODING — STATEMENT
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 16,
                      lineHeight: 1.7,
                      fontWeight: 700,
                      letterSpacing: "-0.01em",
                      color: INK,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {hero.vibes}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 0,
                    marginTop: 36,
                    border: `1px solid ${INK}`,
                    width: "fit-content",
                  }}
                >
                  <a
                    href={FORM_URL}
                    target="_blank"
                    rel="noopener"
                    style={{
                      ...label,
                      fontSize: 11,
                      color: PAPER,
                      background: INK,
                      textDecoration: "none",
                      padding: "16px 28px",
                    }}
                  >
                    {hero.primaryCta} →
                  </a>
                  <a
                    href="#works"
                    style={{
                      ...label,
                      fontSize: 11,
                      color: INK,
                      background: PAPER,
                      textDecoration: "none",
                      padding: "16px 28px",
                      borderLeft: `1px solid ${INK}`,
                    }}
                  >
                    {hero.secondaryCta}
                  </a>
                </div>
              </div>

              {/* right column — figure */}
              <div>
                <figure style={{ margin: 0 }}>
                  <div style={{ aspectRatio: "4 / 5", border: `1px solid ${LINE}`, overflow: "hidden", position: "relative" }}>
                    <img
                      src="/images/IMG_5506.JPG"
                      alt="第1期の記録写真"
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        ...label,
                        fontSize: 10,
                        color: PAPER,
                        background: RED,
                        padding: "5px 9px",
                      }}
                    >
                      FIG. 00 — FIELD
                    </span>
                  </div>
                  <figcaption style={{ ...label, fontWeight: 400, color: GRAY, fontSize: 10, marginTop: 8 }}>
                    第1期の記録写真
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* stats row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                marginTop: 56,
                borderTop: `1px solid ${INK}`,
              }}
            >
              {hero.stats.map((s, i) => (
                <div
                  key={s.label}
                  style={{
                    padding: "20px 0",
                    borderLeft: i === 0 ? "none" : `1px solid ${LINE}`,
                    paddingLeft: i === 0 ? 0 : 28,
                  }}
                >
                  <div style={{ ...label, fontSize: 10, color: RED, marginBottom: 10 }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>
                    {s.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 01 CONTEXT ===================== */}
        <section id="context" style={{ ...container, paddingTop: 72, paddingBottom: 72 }}>
          <SectionIndex num="01" en={context.en} jp={context.title.join("")} />
          <p
            style={{
              maxWidth: 640,
              margin: "0 0 48px",
              fontSize: 16,
              lineHeight: 1.85,
              color: "#333",
            }}
          >
            {context.lead}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              borderTop: `1px solid ${INK}`,
            }}
          >
            {context.bases.map((b, i) => (
              <div
                key={b.place}
                style={{
                  padding: "28px 28px 28px 0",
                  paddingLeft: i === 0 ? 0 : 28,
                  borderLeft: i === 0 ? "none" : `1px solid ${LINE}`,
                }}
              >
                <img
                  src={["/images/photo-discussion.jpg", "/images/DSC_0705.JPG", "/images/photo-coding-circle.jpg"][i]}
                  alt={b.place}
                  style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block", border: `1px solid ${LINE}`, marginBottom: 18 }}
                />
                <div style={{ ...label, fontSize: 10, color: RED, marginBottom: 6 }}>
                  {"0" + (i + 1)}
                </div>
                <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.01em" }}>
                  {b.place}
                </div>
                <div style={{ ...label, fontSize: 10, color: GRAY, margin: "6px 0 16px" }}>
                  {b.sub}
                </div>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.8, color: "#444" }}>
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== 02 INSIGHT ===================== */}
        <section style={{ background: PAPER, color: INK }}>
          <div style={{ ...container, paddingTop: 72, paddingBottom: 72 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: 32,
                borderTop: `2px solid ${RED}`,
                paddingTop: 18,
                marginBottom: 48,
              }}
            >
              <div
                style={{
                  fontSize: 56,
                  lineHeight: 0.9,
                  fontWeight: 700,
                  color: RED,
                }}
              >
                02
              </div>
              <div>
                <div style={{ ...label, fontSize: 11, color: GRAY, marginBottom: 10 }}>
                  {insight.en}
                </div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: 34,
                    lineHeight: 1.1,
                    fontWeight: 700,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {insight.title.join("")}
                </h2>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 6fr) minmax(0, 6fr)",
                gap: 56,
                alignItems: "start",
              }}
            >
              <div>
                {insight.body.map((p, i) => (
                  <p
                    key={i}
                    style={{
                      margin: i === 0 ? 0 : "20px 0 0",
                      fontSize: 15,
                      lineHeight: 1.9,
                      color: "#333",
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>
              <div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 24,
                    lineHeight: 1.5,
                    fontWeight: 700,
                    letterSpacing: "-0.01em",
                    borderLeft: `3px solid ${RED}`,
                    paddingLeft: 24,
                  }}
                >
                  {insight.punch}
                </p>
                <div style={{ ...hairline, borderColor: LINE, margin: "28px 0 0" }} />
                <p style={{ margin: "20px 0 0", fontSize: 13.5, lineHeight: 1.8, color: "#444", whiteSpace: "pre-line" }}>
                  {insight.note}
                </p>
                <div style={{ ...label, fontSize: 10, color: RED, marginTop: 12 }}>
                  {insight.noteEn}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 03 CURRICULUM ===================== */}
        <section id="curriculum" style={{ ...container, paddingTop: 72, paddingBottom: 72 }}>
          <SectionIndex num="03" en={curriculum.en} jp={curriculum.title.join("")} />
          <p
            style={{
              maxWidth: 640,
              margin: "0 0 48px",
              fontSize: 16,
              lineHeight: 1.85,
              color: "#333",
            }}
          >
            {curriculum.lead}
          </p>
          <div style={{ borderTop: `1px solid ${INK}` }}>
            {curriculum.phases.map((p) => (
              <div
                key={p.num}
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px minmax(0, 3fr) minmax(0, 6fr)",
                  gap: 32,
                  padding: "32px 0",
                  borderBottom: `1px solid ${LINE}`,
                  alignItems: "start",
                }}
              >
                <div
                  style={{
                    fontSize: 48,
                    lineHeight: 0.9,
                    fontWeight: 700,
                    color: RED,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {p.num}
                </div>
                <div>
                  <div style={{ ...label, fontSize: 10, color: GRAY, marginBottom: 8 }}>
                    {p.en}
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.01em" }}>
                    {p.name}
                  </div>
                  <div style={{ ...label, fontSize: 10, color: INK, marginTop: 10, fontWeight: 400 }}>
                    {p.when}
                  </div>
                </div>
                <div>
                  {p.body.map((b, i) => (
                    <p
                      key={i}
                      style={{
                        margin: i === 0 ? 0 : "14px 0 0",
                        fontSize: 14,
                        lineHeight: 1.85,
                        color: "#444",
                      }}
                    >
                      {b}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== 04 WORKS ===================== */}
        <section id="works" style={{ background: FILL, borderTop: `1px solid ${INK}` }}>
          <div style={{ ...container, paddingTop: 72, paddingBottom: 72 }}>
            <SectionIndex num="04" en="Output of Cohort 00–01." jp="第0期・第1期の制作物。" />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 1,
                background: LINE,
                border: `1px solid ${LINE}`,
              }}
            >
              {works.map((w, i) => (
                <article
                  key={w.name}
                  style={{
                    background: PAPER,
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      borderBottom: `1px solid ${LINE}`,
                      background: "#000",
                    }}
                  >
                    <img
                      src={w.img}
                      alt={w.name}
                      style={{
                        display: "block",
                        width: "100%",
                        aspectRatio: "4 / 3",
                        objectFit: "cover",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        ...label,
                        fontSize: 10,
                        color: PAPER,
                        background: RED,
                        padding: "5px 9px",
                      }}
                    >
                      {"FIG. " + String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      style={{
                        position: "absolute",
                        top: 0,
                        right: 0,
                        ...label,
                        fontSize: 10,
                        color: PAPER,
                        background: INK,
                        padding: "5px 9px",
                      }}
                    >
                      {w.cohort ?? "第0期"}
                    </span>
                  </div>
                  <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>
                    <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>
                      {w.name}
                    </h3>
                    <div style={{ ...label, fontSize: 10, color: GRAY, margin: "6px 0 12px", fontWeight: 400 }}>
                      {w.by}
                    </div>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.75, color: "#444", flex: 1 }}>
                      {w.desc}
                    </p>
                    <div
                      style={{
                        ...label,
                        fontSize: 9,
                        color: INK,
                        marginTop: 16,
                        paddingTop: 12,
                        borderTop: `1px solid ${LINE}`,
                      }}
                    >
                      {w.tag}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 05 VOICES ===================== */}
        <section id="voices" style={{ ...container, paddingTop: 72, paddingBottom: 72 }}>
          <SectionIndex num="05" en="Voices." jp="参加者の声。" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              borderTop: `1px solid ${INK}`,
            }}
          >
            {voices.map((v, i) => (
              <div
                key={v.name}
                style={{
                  padding: "32px 32px 32px 0",
                  paddingLeft: i === 0 ? 0 : 40,
                  borderLeft: i === 0 ? "none" : `1px solid ${LINE}`,
                }}
              >
                <div
                  style={{
                    fontSize: 64,
                    lineHeight: 0.8,
                    fontWeight: 700,
                    color: RED,
                    marginBottom: 20,
                  }}
                >
                  {v.initial}
                </div>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.75, color: INK, fontWeight: 500 }}>
                  “{v.body}”
                </p>
                <div
                  style={{
                    marginTop: 24,
                    paddingTop: 14,
                    borderTop: `1px solid ${LINE}`,
                    display: "flex",
                    alignItems: "baseline",
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 700 }}>{v.name}</span>
                  <span style={{ ...label, fontSize: 10, color: GRAY, fontWeight: 400 }}>
                    {v.meta}
                  </span>
                  <span style={{ ...label, fontSize: 10, color: RED }}>
                    {v.cohort ?? "第0期"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== 06 GUIDES ===================== */}
        <section id="guides" style={{ background: PAPER, color: INK }}>
          <div style={{ ...container, paddingTop: 72, paddingBottom: 72 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: 32,
                borderTop: `2px solid ${RED}`,
                paddingTop: 18,
                marginBottom: 48,
              }}
            >
              <div style={{ fontSize: 56, lineHeight: 0.9, fontWeight: 700, color: RED }}>06</div>
              <div>
                <div style={{ ...label, fontSize: 11, color: GRAY, marginBottom: 10 }}>
                  The Guides.
                </div>
                <h2 style={{ margin: 0, fontSize: 34, lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.01em" }}>
                  伴走するふたり。
                </h2>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 1,
                background: LINE,
                border: `1px solid ${LINE}`,
              }}
            >
              {guides.map((g) => (
                <div
                  key={g.nameEn}
                  style={{
                    background: PAPER,
                    padding: 28,
                    display: "grid",
                    gridTemplateColumns: "120px 1fr",
                    gap: 24,
                    alignItems: "start",
                  }}
                >
                  <img
                    src={g.photo}
                    alt={g.nameJp}
                    style={{
                      width: "100%",
                      aspectRatio: "3 / 4",
                      objectFit: "cover",
                      border: `1px solid ${LINE}`,
                    }}
                  />
                  <div>
                    <div style={{ ...label, fontSize: 10, color: RED, marginBottom: 8 }}>
                      {g.badge}
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.01em" }}>
                      {g.nameJp}
                    </div>
                    <div style={{ ...label, fontSize: 10, color: GRAY, margin: "4px 0 14px" }}>
                      {g.nameEn}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: INK, marginBottom: 10 }}>
                      {g.role}
                    </div>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.8, color: "#444" }}>
                      {g.bio}
                    </p>
                    <p style={{ margin: "12px 0 0", paddingTop: 12, borderTop: `1px solid ${LINE}`, fontSize: 13, fontWeight: 700, color: INK, lineHeight: 1.6 }}>
                      {g.quote}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 07 STORY (Behind) ===================== */}
        <section id="story" style={{ ...container, paddingTop: 72, paddingBottom: 72 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "120px minmax(0, 7fr) minmax(0, 4fr)",
              gap: 32,
              borderTop: `2px solid ${INK}`,
              paddingTop: 18,
              alignItems: "start",
            }}
          >
            <div style={{ fontSize: 56, lineHeight: 0.9, fontWeight: 700, color: RED }}>07</div>
            <div>
              <div style={{ ...label, fontSize: 11, color: GRAY, marginBottom: 14 }}>
                {behind.en}
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 44,
                  lineHeight: 1.05,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                }}
              >
                {behind.title}
              </h2>
              <p style={{ maxWidth: 560, margin: "24px 0 32px", fontSize: 15, lineHeight: 1.85, color: "#333" }}>
                {behind.lead}
              </p>
              <a
                href={BEHIND_URL}
                style={{
                  ...label,
                  fontSize: 11,
                  color: PAPER,
                  background: INK,
                  textDecoration: "none",
                  padding: "16px 28px",
                  display: "inline-block",
                }}
              >
                {behind.cta} →
              </a>
              <p style={{ margin: "28px 0 0", maxWidth: 560, fontSize: 14, lineHeight: 1.85, color: GRAY }}>
                {behind.coda}
              </p>
            </div>
            <figure style={{ margin: 0 }}>
              <div style={{ aspectRatio: "3 / 4", border: `1px solid ${LINE}`, overflow: "hidden", position: "relative" }}>
                <img
                  src="/behind/images/03-island-2022.jpg"
                  alt="ふたりの原っぱ"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                <span style={{ position: "absolute", top: 0, left: 0, ...label, fontSize: 10, color: PAPER, background: RED, padding: "5px 9px" }}>FIG. 07 — STORY</span>
              </div>
              <figcaption style={{ ...label, fontWeight: 400, color: GRAY, fontSize: 10, marginTop: 8 }}>ふたりの原っぱ / 2022</figcaption>
            </figure>
          </div>
        </section>

        {/* ===================== 08 APPLY ===================== */}
        <section id="apply" style={{ background: INK, color: PAPER, borderTop: `1px solid ${INK}` }}>
          <div style={{ ...container, paddingTop: 72, paddingBottom: 80 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: 32,
                borderTop: `2px solid ${RED}`,
                paddingTop: 18,
                marginBottom: 48,
              }}
            >
              <div style={{ fontSize: 56, lineHeight: 0.9, fontWeight: 700, color: RED }}>08</div>
              <div>
                <div style={{ ...label, fontSize: 11, color: "#9a9a9a", marginBottom: 10 }}>
                  Application — {cohort2.status}
                </div>
                <h2 style={{ margin: 0, fontSize: 34, lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.01em" }}>
                  第2期に申し込む。
                </h2>
              </div>
            </div>

            <p style={{ margin: "0 0 40px", maxWidth: 680, fontSize: 16, lineHeight: 1.85, fontWeight: 500, color: "#e3e3e3" }}>
              {cohort2.reassure}
            </p>

            {/* specs grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 1,
                background: "#333",
                border: "1px solid #333",
                marginBottom: 48,
              }}
            >
              {specs.map((s) => (
                <div key={s.label} style={{ background: INK, padding: "24px 22px" }}>
                  <div style={{ ...label, fontSize: 10, color: RED, marginBottom: 14 }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 10 }}>
                    {s.val}
                  </div>
                  <div style={{ fontSize: 12, lineHeight: 1.7, color: "#a8a8a8", whiteSpace: "pre-line" }}>
                    {s.sub}
                  </div>
                </div>
              ))}
            </div>

            {/* two columns: conditions + how to apply */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 56,
                marginBottom: 56,
              }}
            >
              <div>
                <div style={{ ...label, fontSize: 11, color: RED, marginBottom: 20, paddingBottom: 12, borderBottom: "1px solid #3a3a3a" }}>
                  Conditions / こんな方へ
                </div>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {conditions.map((c, i) => (
                    <li
                      key={i}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "36px 1fr",
                        gap: 12,
                        padding: "14px 0",
                        borderBottom: "1px solid #2c2c2c",
                        fontSize: 14,
                        lineHeight: 1.7,
                        color: "#e3e3e3",
                      }}
                    >
                      <span style={{ ...label, fontSize: 11, color: RED }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div style={{ ...label, fontSize: 11, color: RED, marginBottom: 20, paddingBottom: 12, borderBottom: "1px solid #3a3a3a" }}>
                  How to Apply / 申込の流れ
                </div>
                <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {howToApply.map((h, i) => (
                    <li
                      key={i}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "36px 1fr",
                        gap: 12,
                        padding: "14px 0",
                        borderBottom: "1px solid #2c2c2c",
                        fontSize: 14,
                        lineHeight: 1.7,
                        color: "#e3e3e3",
                      }}
                    >
                      <span style={{ ...label, fontSize: 11, color: "#9a9a9a" }}>
                        {"S" + (i + 1)}
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* schedule strip + big CTA */}
            <div
              style={{
                borderTop: "2px solid #fff",
                paddingTop: 28,
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: 40,
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ ...label, fontSize: 10, color: "#9a9a9a", marginBottom: 12 }}>
                  Schedule
                </div>
                <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 700 }}>
                      {cohort2.openingDate}
                    </div>
                    <div style={{ ...label, fontSize: 10, color: "#9a9a9a", fontWeight: 400, marginTop: 4 }}>
                      Opening · {cohort2.openingPlace}
                    </div>
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: RED, alignSelf: "center" }}>→</div>
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 700 }}>
                      {cohort2.closingDate}
                    </div>
                    <div style={{ ...label, fontSize: 10, color: "#9a9a9a", fontWeight: 400, marginTop: 4 }}>
                      Closing · {cohort2.closingPlace}
                    </div>
                  </div>
                </div>
              </div>
              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener"
                style={{
                  ...label,
                  fontSize: 14,
                  color: PAPER,
                  background: RED,
                  textDecoration: "none",
                  padding: "22px 40px",
                  whiteSpace: "nowrap",
                }}
              >
                {hero.primaryCta} →
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ===================== FOOTER ===================== */}
      <footer style={{ background: PAPER, borderTop: `1px solid ${INK}` }}>
        <div
          style={{
            ...container,
            paddingTop: 48,
            paddingBottom: 48,
            display: "grid",
            gridTemplateColumns: "minmax(0, 6fr) minmax(0, 6fr)",
            gap: 40,
            alignItems: "start",
          }}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: 22, letterSpacing: "-0.02em" }}>
              DIGITAL HARAPPA DAIGAKU
            </div>
            <div style={{ ...label, fontSize: 10, color: GRAY, marginTop: 10, fontWeight: 400 }}>
              {hero.tagline}
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
            }}
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                style={{ ...label, fontSize: 10, color: INK, textDecoration: "none" }}
              >
                {n.label}
              </a>
            ))}
            <a href="#apply" style={{ ...label, fontSize: 10, color: RED, textDecoration: "none" }}>
              Apply
            </a>
          </div>
        </div>
        <div style={{ ...container, paddingBottom: 32 }}>
          <div style={{ ...hairline, borderColor: LINE, paddingTop: 20 }}>
            <span style={{ ...label, fontSize: 9, color: GRAY, fontWeight: 400 }}>
              © Digital Harappa Daigaku — Preview C / Swiss Typographic
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
