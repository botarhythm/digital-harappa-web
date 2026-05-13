import Link from "next/link";

const photos = [
  "/images/cohort00-event-1.jpg",
  "/images/cohort00-event-3.jpg",
  "/images/cohort00-event-2.jpg",
];

export default function SceneStrip() {
  return (
    <section style={{ background: "var(--paper)", padding: "80px 0 100px" }}>
      <div className="resp-container" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ marginBottom: 28, maxWidth: 760 }}>
          <h3 style={{
            fontFamily: "var(--font-serif)", fontWeight: 600,
            fontSize: "clamp(22px, 2.4vw, 30px)", lineHeight: 1.4,
            color: "var(--sea-deep)", margin: "0 0 12px", letterSpacing: "-0.01em",
          }}>
            最終日まで、人と人で学び合う。
          </h3>
          <p style={{ fontSize: 15, lineHeight: 1.95, color: "var(--ink-soft)", margin: 0 }}>
            AIと向き合うのは一人の作業。けれどデジタル原っぱは、最後まで隣で誰かが手を動かしている。
            <strong style={{
              color: "var(--ink)", fontWeight: 600,
              background: "linear-gradient(transparent 62%, rgba(196, 117, 74, 0.4) 62%)",
              padding: "0 2px",
            }}>オンラインだけでなくオフラインの人間同士の交流を大切にしているコミュニティ</strong>です。
            <br />
            <span style={{ fontSize: 13, opacity: 0.75 }}>
              （写真：第0期クロージングデイ／南房総・シラハマ校舎にて。会場は回によって変わる可能性がございます。）
            </span>
          </p>
        </div>

        <div
          className="resp-scene-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 12,
          }}
        >
          {photos.map((src) => (
            <figure
              key={src}
              className="resp-scene-tile"
              style={{
                position: "relative",
                aspectRatio: "4/3",
                margin: 0,
                overflow: "hidden",
                background: "var(--paper-deep)",
              }}
            >
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: `url('${src}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }} />
            </figure>
          ))}
        </div>

        <div style={{ marginTop: 40 }}>
          <Link href="#apply" style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            padding: "16px 28px",
            background: "var(--sea-deep)",
            color: "var(--paper)",
            textDecoration: "none",
            borderRadius: 999,
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            fontWeight: 500,
            letterSpacing: "0.04em",
            border: "1px solid var(--sea-deep)",
          }}>
            第1期にエントリー <span style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
