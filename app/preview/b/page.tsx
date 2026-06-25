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
// プレビュー B案：ビビッド・プレイフル
// 明るく元気な配色 × 有機的な角丸・ブロブ × チャンキーな太字タイポ。
// 「原っぱ」＝草原・子供の遊び心。賑やかで前向き、品のある楽しさ。
// =============================================================================

const C = {
  cream: "#FFFBF0",
  ink: "#1F2533",
  sun: "#FFC93C",
  coral: "#FF6B5B",
  leaf: "#3DBE8B",
  sky: "#4DA8FF",
  grape: "#7B5BFF",
  pink: "#FF8FB1",
  white: "#FFFFFF",
};

const sansStack =
  'var(--font-sans, "Noto Sans JP"), "Noto Sans JP", system-ui, sans-serif';
const serifItalic =
  '"Cormorant Garamond", var(--font-serif, "Noto Serif JP"), serif';
const mono = '"JetBrains Mono", ui-monospace, monospace';

// ハンドドロー風アンダーライン
function Squiggle({ color = C.coral }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      style={{ display: "block", width: "100%", height: 12 }}
      aria-hidden="true"
    >
      <path
        d="M2 8 C 30 2, 50 12, 80 6 S 140 2, 170 8 S 198 6, 198 6"
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
      />
    </svg>
  );
}

// 有機的なブロブ
function Blob({
  color,
  size = 320,
  style,
}: {
  color: string;
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      style={{ position: "absolute", ...style }}
      aria-hidden="true"
    >
      <path
        fill={color}
        d="M44.7,-58.1C56.8,-49.1,64.5,-34.3,68.1,-18.6C71.7,-2.9,71.2,13.7,64.8,27.5C58.3,41.3,46,52.3,31.9,59.6C17.8,66.9,1.9,70.5,-13.9,68.4C-29.7,66.3,-45.3,58.5,-56.3,46C-67.3,33.5,-73.6,16.7,-73.4,0.1C-73.2,-16.5,-66.5,-33,-55.4,-42.4C-44.3,-51.8,-28.8,-54.1,-13.9,-58.9C1,-63.7,17.4,-71,30.6,-69.4C43.8,-67.8,53.8,-57.3,44.7,-58.1Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

const wrap: React.CSSProperties = {
  maxWidth: 1200,
  margin: "0 auto",
  padding: "0 28px",
};

const stickerBadge: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: C.sun,
  color: C.ink,
  fontWeight: 800,
  fontSize: 13,
  letterSpacing: "0.04em",
  padding: "8px 16px",
  borderRadius: 999,
  border: `3px solid ${C.ink}`,
  boxShadow: `3px 3px 0 ${C.ink}`,
  transform: "rotate(-2deg)",
};

const chunkyBtn = (bg: string, fg = C.ink): React.CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  background: bg,
  color: fg,
  fontWeight: 800,
  fontSize: 17,
  textDecoration: "none",
  padding: "16px 30px",
  borderRadius: 999,
  border: `3px solid ${C.ink}`,
  boxShadow: `5px 6px 0 ${C.ink}`,
});

const eyebrow = (color: string): React.CSSProperties => ({
  fontFamily: mono,
  fontSize: 13,
  fontWeight: 600,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color,
});

const sectionTitle: React.CSSProperties = {
  fontFamily: sansStack,
  fontWeight: 900,
  fontSize: "clamp(30px, 4.4vw, 52px)",
  lineHeight: 1.12,
  letterSpacing: "0.01em",
  color: C.ink,
  margin: "10px 0 0",
};

const card = (bg = C.white): React.CSSProperties => ({
  background: bg,
  borderRadius: 28,
  border: `3px solid ${C.ink}`,
  boxShadow: `6px 7px 0 ${C.ink}`,
});

export default function PreviewB() {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        minHeight: "100vh",
        background: C.cream,
        color: C.ink,
        fontFamily: sansStack,
        overflowX: "hidden",
      }}
    >
      {/* ===== Header Nav ===== */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(255,251,240,0.92)",
          backdropFilter: "blur(8px)",
          borderBottom: `3px solid ${C.ink}`,
        }}
      >
        <div
          style={{
            ...wrap,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 70,
          }}
        >
          <a
            href="#top"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
              color: C.ink,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                background: C.leaf,
                color: C.white,
                borderRadius: 14,
                border: `3px solid ${C.ink}`,
                fontWeight: 900,
                fontSize: 20,
                transform: "rotate(-4deg)",
              }}
            >
              原
            </span>
            <span style={{ fontWeight: 900, fontSize: 17 }}>
              デジタル原っぱ大学
            </span>
          </a>

          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 20,
              }}
              className="hide-sm"
            >
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  style={{
                    fontFamily: mono,
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textDecoration: "none",
                    color: C.ink,
                  }}
                >
                  {n.label}
                </a>
              ))}
            </div>
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener"
              style={{
                ...chunkyBtn(C.coral, C.white),
                fontSize: 14,
                padding: "10px 20px",
                boxShadow: `3px 4px 0 ${C.ink}`,
              }}
            >
              第2期に申し込む
            </a>
          </nav>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section id="top" style={{ position: "relative", overflow: "hidden" }}>
        <Blob color={C.pink} size={420} style={{ top: -120, right: -120, opacity: 0.5 }} />
        <Blob color={C.sky} size={300} style={{ bottom: -140, left: -110, opacity: 0.35 }} />
        <div
          style={{
            ...wrap,
            position: "relative",
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 48,
            alignItems: "center",
            padding: "72px 28px 84px",
          }}
        >
          <div>
            <span style={stickerBadge}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  background: C.coral,
                  display: "inline-block",
                }}
              />
              {hero.badge}・{hero.badgeSub}
            </span>

            <p
              style={{
                ...eyebrow(C.grape),
                marginTop: 22,
                fontStyle: "italic",
                fontFamily: serifItalic,
                fontSize: 19,
                letterSpacing: "0.01em",
                textTransform: "none",
              }}
            >
              {hero.tagline}
            </p>

            <h1
              style={{
                fontWeight: 900,
                fontSize: "clamp(38px, 6vw, 72px)",
                lineHeight: 1.08,
                letterSpacing: "0.005em",
                margin: "10px 0 0",
              }}
            >
              {hero.titleLines[0]}
              <br />
              <span style={{ position: "relative", display: "inline-block" }}>
                {hero.titleLines[1]}
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: -8,
                  }}
                >
                  <Squiggle color={C.sun} />
                </span>
              </span>
            </h1>

            <p
              style={{
                marginTop: 28,
                fontSize: 17,
                lineHeight: 1.95,
                fontWeight: 500,
                maxWidth: 520,
                color: "#37404f",
              }}
            >
              {hero.lead}
            </p>

            <div
              style={{
                marginTop: 24,
                background: "#fff",
                border: `3px solid ${C.ink}`,
                borderRadius: 18,
                boxShadow: `4px 5px 0 ${C.grape}`,
                padding: "14px 18px",
                maxWidth: 520,
                fontWeight: 800,
                fontSize: 15,
                lineHeight: 1.7,
                transform: "rotate(-0.6deg)",
              }}
            >
              <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.14em", color: C.coral, fontWeight: 700, marginBottom: 8 }}>
                VIBES CODING — 私たちのステートメント
              </div>
              <div style={{ whiteSpace: "pre-line" }}>{hero.vibes}</div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 32 }}>
              <a href={FORM_URL} target="_blank" rel="noopener" style={chunkyBtn(C.sun)}>
                {hero.primaryCta} →
              </a>
              <a
                href="#works"
                style={{
                  ...chunkyBtn(C.white),
                  boxShadow: `4px 5px 0 ${C.ink}`,
                }}
              >
                {hero.secondaryCta}
              </a>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 14,
                marginTop: 40,
              }}
            >
              {hero.stats.map((s, i) => (
                <div
                  key={s.label}
                  style={{
                    ...card([C.leaf, C.sky, C.grape][i] + "22"),
                    background: "#fff",
                    padding: "12px 18px",
                    borderRadius: 18,
                    boxShadow: `3px 4px 0 ${C.ink}`,
                    transform: `rotate(${[-1.5, 1, -0.5][i]}deg)`,
                  }}
                >
                  <div style={{ ...eyebrow([C.leaf, C.sky, C.grape][i]), fontSize: 11 }}>
                    {s.label}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 15, marginTop: 4 }}>{s.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ヒーロー画像＝ダミープレースホルダー */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "relative",
                aspectRatio: "4 / 5",
                background: C.ink,
                borderRadius: 40,
                border: `4px solid ${C.ink}`,
                boxShadow: `10px 12px 0 ${C.ink}`,
                overflow: "hidden",
                transform: "rotate(2deg)",
              }}
            >
              <img
                src="/images/IMG_5506.JPG"
                alt="第1期の様子"
                style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <span
              style={{
                ...stickerBadge,
                position: "absolute",
                bottom: -16,
                left: -10,
                background: C.leaf,
                color: C.white,
                transform: "rotate(-6deg)",
              }}
            >
              つくるを、遊ぶ。
            </span>
          </div>
        </div>
      </section>

      {/* ===== Context ===== */}
      <section id="context" style={{ padding: "70px 0" }}>
        <div style={wrap}>
          <p style={eyebrow(C.sky)}>{context.en}</p>
          <h2 style={sectionTitle}>
            {context.title[0]}
            {context.title[1]}
          </h2>
          <p
            style={{
              marginTop: 18,
              maxWidth: 640,
              fontSize: 16.5,
              lineHeight: 1.9,
              fontWeight: 500,
              color: "#37404f",
            }}
          >
            {context.lead}
          </p>

          <div
            style={{
              marginTop: 40,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 22,
            }}
          >
            {context.bases.map((b, i) => {
              const accent = [C.leaf, C.sky, C.grape][i];
              return (
                <div
                  key={b.place}
                  style={{
                    ...card(),
                    padding: 26,
                    transform: `rotate(${[-1, 0.6, -0.6][i]}deg)`,
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      width: 44,
                      height: 44,
                      borderRadius: 16,
                      background: accent,
                      border: `3px solid ${C.ink}`,
                    }}
                  />
                  <div style={{ ...eyebrow(accent), marginTop: 16 }}>{b.sub}</div>
                  <h3 style={{ fontWeight: 900, fontSize: 24, margin: "4px 0 0" }}>
                    {b.place}
                  </h3>
                  <p
                    style={{
                      marginTop: 12,
                      fontSize: 14.5,
                      lineHeight: 1.85,
                      fontWeight: 500,
                      color: "#3a4350",
                    }}
                  >
                    {b.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Insight ===== */}
      <section style={{ padding: "20px 0 80px" }}>
        <div style={wrap}>
          <div
            style={{
              ...card(C.grape),
              color: C.white,
              padding: "48px clamp(28px, 5vw, 64px)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Blob color="#ffffff22" size={280} style={{ top: -90, right: -70 }} />
            <div style={{ position: "relative", maxWidth: 760 }}>
              <p style={{ ...eyebrow(C.sun) }}>{insight.en}</p>
              <h2
                style={{
                  fontWeight: 900,
                  fontSize: "clamp(28px, 4vw, 46px)",
                  lineHeight: 1.15,
                  margin: "10px 0 0",
                  color: C.white,
                }}
              >
                {insight.title[0]}
                {insight.title[1]}
              </h2>
              <div style={{ marginTop: 22 }}>
                {insight.body.map((p, i) => (
                  <p
                    key={i}
                    style={{
                      fontSize: 16.5,
                      lineHeight: 1.95,
                      fontWeight: 500,
                      margin: "0 0 12px",
                      color: "#f3eeff",
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div
                style={{
                  marginTop: 22,
                  background: C.sun,
                  color: C.ink,
                  borderRadius: 22,
                  border: `3px solid ${C.ink}`,
                  boxShadow: `4px 5px 0 rgba(0,0,0,0.35)`,
                  padding: "20px 24px",
                  fontWeight: 800,
                  fontSize: 19,
                  lineHeight: 1.6,
                  transform: "rotate(-1deg)",
                }}
              >
                {insight.punch}
              </div>

              <p
                style={{
                  marginTop: 22,
                  fontSize: 15,
                  lineHeight: 1.85,
                  fontWeight: 500,
                  color: "#e7ddff",
                  whiteSpace: "pre-line",
                }}
              >
                {insight.note}{" "}
                <span style={{ fontFamily: serifItalic, fontStyle: "italic", color: C.sun }}>
                  {insight.noteEn}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Curriculum ===== */}
      <section id="curriculum" style={{ padding: "10px 0 80px" }}>
        <div style={wrap}>
          <p style={eyebrow(C.coral)}>{curriculum.en}</p>
          <h2 style={sectionTitle}>
            {curriculum.title[0]}
            {curriculum.title[1]}
          </h2>
          <p
            style={{
              marginTop: 18,
              maxWidth: 660,
              fontSize: 16.5,
              lineHeight: 1.9,
              fontWeight: 500,
              color: "#37404f",
            }}
          >
            {curriculum.lead}
          </p>

          <div
            style={{
              marginTop: 40,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 22,
            }}
          >
            {curriculum.phases.map((ph, i) => {
              const accent = [C.coral, C.sky, C.leaf][i];
              return (
                <div
                  key={ph.num}
                  style={{
                    ...card(),
                    padding: 26,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 58,
                      height: 58,
                      borderRadius: 20,
                      background: accent,
                      color: C.white,
                      border: `3px solid ${C.ink}`,
                      boxShadow: `3px 3px 0 ${C.ink}`,
                      fontWeight: 900,
                      fontSize: 24,
                      fontFamily: mono,
                      transform: "rotate(-4deg)",
                    }}
                  >
                    {ph.num}
                  </span>
                  <div style={{ ...eyebrow(accent), marginTop: 18, fontSize: 11 }}>{ph.en}</div>
                  <h3 style={{ fontWeight: 900, fontSize: 26, margin: "6px 0 0" }}>{ph.name}</h3>
                  <div
                    style={{
                      fontFamily: mono,
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#6b7280",
                      marginTop: 6,
                    }}
                  >
                    {ph.when}
                  </div>
                  <div style={{ marginTop: 14 }}>
                    {ph.body.map((p, j) => (
                      <p
                        key={j}
                        style={{
                          fontSize: 14,
                          lineHeight: 1.85,
                          fontWeight: 500,
                          margin: "0 0 10px",
                          color: "#3a4350",
                        }}
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Works ===== */}
      <section id="works" style={{ padding: "10px 0 80px" }}>
        <div style={wrap}>
          <p style={eyebrow(C.grape)}>Works · 第0期・第1期の制作物</p>
          <h2 style={sectionTitle}>言葉から、ものが生まれた。</h2>

          <div
            style={{
              marginTop: 40,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {works.map((w, i) => {
              const accent = [C.coral, C.sun, C.leaf, C.sky, C.grape, C.pink][i % 6];
              return (
                <div
                  key={w.name}
                  style={{
                    ...card(),
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      background: accent + "26",
                      borderBottom: `3px solid ${C.ink}`,
                      aspectRatio: "16 / 10",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={w.img}
                      alt={w.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: 10,
                        left: 10,
                        fontFamily: mono,
                        fontSize: 10,
                        fontWeight: 700,
                        color: C.white,
                        background: C.ink,
                        padding: "3px 9px",
                        borderRadius: 999,
                      }}
                    >
                      {w.cohort ?? "第0期"}
                    </span>
                  </div>
                  <div style={{ padding: 20, display: "flex", flexDirection: "column", flex: 1 }}>
                    <span
                      style={{
                        alignSelf: "flex-start",
                        fontFamily: mono,
                        fontSize: 10.5,
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        color: C.ink,
                        background: accent,
                        padding: "4px 10px",
                        borderRadius: 999,
                        border: `2px solid ${C.ink}`,
                      }}
                    >
                      {w.tag}
                    </span>
                    <h3 style={{ fontWeight: 900, fontSize: 19, margin: "12px 0 0" }}>{w.name}</h3>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: accent, marginTop: 2 }}>
                      {w.by}
                    </div>
                    <p
                      style={{
                        fontSize: 13.5,
                        lineHeight: 1.8,
                        fontWeight: 500,
                        color: "#3a4350",
                        marginTop: 10,
                      }}
                    >
                      {w.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Voices ===== */}
      <section id="voices" style={{ padding: "10px 0 80px" }}>
        <div style={wrap}>
          <p style={eyebrow(C.leaf)}>Voices · 参加者の声</p>
          <h2 style={sectionTitle}>原っぱで、何が変わった？</h2>

          <div
            style={{
              marginTop: 40,
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 24,
            }}
          >
            {voices.map((v, i) => {
              const accent = [C.sun, C.sky][i];
              return (
                <div
                  key={v.name}
                  style={{
                    ...card(),
                    padding: 30,
                    transform: `rotate(${[-0.8, 0.8][i]}deg)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 54,
                        height: 54,
                        borderRadius: 999,
                        background: accent,
                        color: C.ink,
                        border: `3px solid ${C.ink}`,
                        fontWeight: 900,
                        fontSize: 22,
                      }}
                    >
                      {v.initial}
                    </span>
                    <div>
                      <div style={{ fontWeight: 900, fontSize: 17 }}>{v.name}</div>
                      <div style={{ fontFamily: mono, fontSize: 12, color: "#6b7280" }}>
                        {v.meta} · <span style={{ color: accent, fontWeight: 700 }}>{v.cohort ?? "第0期"}</span>
                      </div>
                    </div>
                  </div>
                  <p
                    style={{
                      marginTop: 18,
                      fontSize: 15.5,
                      lineHeight: 1.95,
                      fontWeight: 500,
                      color: "#2b3340",
                    }}
                  >
                    「{v.body}」
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Guides ===== */}
      <section id="guides" style={{ padding: "10px 0 80px" }}>
        <div style={wrap}>
          <p style={eyebrow(C.coral)}>Guides · 案内人</p>
          <h2 style={sectionTitle}>ふたりの、原っぱの住人。</h2>

          <div
            style={{
              marginTop: 40,
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 24,
            }}
          >
            {guides.map((g, i) => {
              const accent = [C.leaf, C.grape][i];
              return (
                <div
                  key={g.nameEn}
                  style={{
                    ...card(),
                    padding: 26,
                    display: "flex",
                    gap: 20,
                  }}
                >
                  <div
                    style={{
                      flex: "0 0 auto",
                      width: 116,
                      height: 116,
                      borderRadius: 26,
                      overflow: "hidden",
                      border: `3px solid ${C.ink}`,
                      boxShadow: `4px 4px 0 ${accent}`,
                      transform: "rotate(-3deg)",
                    }}
                  >
                    <img
                      src={g.photo}
                      alt={g.nameJp}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <span
                      style={{
                        display: "inline-block",
                        fontFamily: mono,
                        fontSize: 11,
                        fontWeight: 600,
                        color: C.white,
                        background: accent,
                        padding: "3px 10px",
                        borderRadius: 999,
                        border: `2px solid ${C.ink}`,
                      }}
                    >
                      {g.badge}
                    </span>
                    <h3 style={{ fontWeight: 900, fontSize: 21, margin: "10px 0 0" }}>{g.nameJp}</h3>
                    <div style={{ fontFamily: serifItalic, fontStyle: "italic", fontSize: 16, color: accent }}>
                      {g.nameEn}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 13, marginTop: 6, color: "#3a4350" }}>
                      {g.role}
                    </div>
                    <p
                      style={{
                        marginTop: 10,
                        fontSize: 13,
                        lineHeight: 1.8,
                        fontWeight: 500,
                        color: "#3a4350",
                      }}
                    >
                      {g.bio}
                    </p>
                    <p style={{ marginTop: 12, fontSize: 14, fontWeight: 800, color: accent, lineHeight: 1.6 }}>
                      “{g.quote}”
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Behind Story ===== */}
      <section id="story" style={{ padding: "10px 0 80px" }}>
        <div style={wrap}>
          <div
            style={{
              ...card(C.sky),
              padding: "48px clamp(28px, 5vw, 60px)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Blob color="#ffffff33" size={300} style={{ bottom: -110, right: -80 }} />
            <div style={{ position: "relative", maxWidth: 680 }}>
              <p style={{ ...eyebrow(C.ink) }}>{behind.en}</p>
              <h2
                style={{
                  fontWeight: 900,
                  fontSize: "clamp(30px, 4.4vw, 50px)",
                  margin: "10px 0 0",
                  color: C.ink,
                }}
              >
                {behind.title}
              </h2>
              <p
                style={{
                  marginTop: 18,
                  fontSize: 16.5,
                  lineHeight: 1.95,
                  fontWeight: 500,
                  color: "#1c2430",
                }}
              >
                {behind.lead}
              </p>
              <a
                href={BEHIND_URL}
                style={{ ...chunkyBtn(C.white), marginTop: 26 }}
              >
                {behind.cta} →
              </a>
              <p style={{ marginTop: 22, fontFamily: serifItalic, fontStyle: "italic", fontSize: 15, lineHeight: 1.9, color: "#3a4350", maxWidth: 520 }}>
                {behind.coda}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Apply ===== */}
      <section id="apply" style={{ padding: "10px 0 90px" }}>
        <div style={wrap}>
          <div
            style={{
              ...card(C.cream),
              padding: "clamp(32px, 5vw, 56px)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Blob color={C.sun} size={280} style={{ top: -100, left: -90, opacity: 0.4 }} />
            <Blob color={C.coral} size={240} style={{ bottom: -110, right: -80, opacity: 0.3 }} />

            <div style={{ position: "relative" }}>
              <span style={{ ...stickerBadge, background: C.coral, color: C.white }}>
                {cohort2.status}
              </span>
              <h2 style={{ ...sectionTitle, marginTop: 18 }}>第2期、ここから始まる。</h2>
              <p
                style={{
                  marginTop: 14,
                  fontFamily: mono,
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#3a4350",
                }}
              >
                {cohort2.openingDate} {cohort2.openingPlace}（オープニング） →{" "}
                {cohort2.closingDate} {cohort2.closingPlace}（クロージング）
              </p>
              <p style={{ marginTop: 16, fontSize: 15, fontWeight: 700, lineHeight: 1.85, color: "#1c2430", maxWidth: 600 }}>
                {cohort2.reassure}
              </p>

              {/* specs grid */}
              <div
                style={{
                  marginTop: 30,
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 16,
                }}
              >
                {specs.map((s, i) => {
                  const accent = [C.leaf, C.sky, C.grape, C.coral][i];
                  return (
                    <div
                      key={s.label}
                      style={{
                        ...card(C.white),
                        padding: 20,
                        boxShadow: `4px 5px 0 ${C.ink}`,
                      }}
                    >
                      <div style={{ ...eyebrow(accent), fontSize: 11 }}>{s.label}</div>
                      <div style={{ fontWeight: 900, fontSize: 20, margin: "6px 0 0" }}>{s.val}</div>
                      <div
                        style={{
                          fontSize: 12,
                          color: "#6b7280",
                          marginTop: 6,
                          whiteSpace: "pre-line",
                          lineHeight: 1.6,
                          fontWeight: 500,
                        }}
                      >
                        {s.sub}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* conditions + howToApply */}
              <div
                style={{
                  marginTop: 30,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 24,
                }}
              >
                <div style={{ ...card(C.white), padding: 26 }}>
                  <h3 style={{ fontWeight: 900, fontSize: 18, margin: 0 }}>
                    🌿 こんな方を待っています
                  </h3>
                  <ul style={{ margin: "16px 0 0", padding: 0, listStyle: "none" }}>
                    {conditions.map((c, i) => (
                      <li
                        key={i}
                        style={{
                          display: "flex",
                          gap: 10,
                          fontSize: 14,
                          lineHeight: 1.7,
                          fontWeight: 500,
                          color: "#2b3340",
                          marginBottom: 10,
                        }}
                      >
                        <span style={{ color: C.leaf, fontWeight: 900 }}>✓</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ ...card(C.white), padding: 26 }}>
                  <h3 style={{ fontWeight: 900, fontSize: 18, margin: 0 }}>
                    📮 申し込みの流れ
                  </h3>
                  <ol style={{ margin: "16px 0 0", padding: 0, listStyle: "none" }}>
                    {howToApply.map((h, i) => (
                      <li
                        key={i}
                        style={{
                          display: "flex",
                          gap: 12,
                          fontSize: 14,
                          lineHeight: 1.6,
                          fontWeight: 500,
                          color: "#2b3340",
                          marginBottom: 12,
                          alignItems: "flex-start",
                        }}
                      >
                        <span
                          style={{
                            flex: "0 0 auto",
                            width: 26,
                            height: 26,
                            borderRadius: 999,
                            background: C.sun,
                            border: `2px solid ${C.ink}`,
                            fontFamily: mono,
                            fontWeight: 800,
                            fontSize: 13,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {i + 1}
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* big CTA */}
              <div
                style={{
                  marginTop: 34,
                  textAlign: "center",
                }}
              >
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener"
                  style={{
                    ...chunkyBtn(C.coral, C.white),
                    fontSize: 20,
                    padding: "20px 44px",
                    boxShadow: `6px 8px 0 ${C.ink}`,
                  }}
                >
                  第2期に申し込む →
                </a>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#6b7280",
                  }}
                >
                  {cohort2.fee}（{cohort2.feeSub}）・{cohort2.capacity}・{cohort2.capacitySub}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer
        style={{
          background: C.ink,
          color: C.cream,
          padding: "44px 0 50px",
        }}
      >
        <div
          style={{
            ...wrap,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                background: C.leaf,
                color: C.white,
                borderRadius: 14,
                fontWeight: 900,
                fontSize: 20,
                transform: "rotate(-4deg)",
              }}
            >
              原
            </span>
            <div>
              <div style={{ fontWeight: 900, fontSize: 16 }}>デジタル原っぱ大学</div>
              <div style={{ fontFamily: mono, fontSize: 12, color: "#9aa4b2" }}>
                Bridging Vision and Reality.
              </div>
            </div>
          </div>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener"
            style={{
              ...chunkyBtn(C.sun),
              fontSize: 14,
              padding: "12px 24px",
              boxShadow: `4px 5px 0 #000`,
            }}
          >
            第2期に申し込む →
          </a>
        </div>
        <div
          style={{
            ...wrap,
            marginTop: 26,
            fontFamily: mono,
            fontSize: 12,
            color: "#7c8694",
          }}
        >
          © {new Date().getFullYear()} デジタル原っぱ大学 — 逗子 × 南房総
        </div>
      </footer>
    </div>
  );
}
