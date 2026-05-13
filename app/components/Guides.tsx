import Image from "next/image";
import Link from "next/link";

const guides = [
  {
    nameEn: "Nobuaki Motozawa",
    nameJp: "元沢 信昭",
    role: "Pacer · 「できる」を拡げる人",
    tagline: "仮説から実装までを高速回転。\n「できる」を拡げる。",
    bio: "ボタリズムコーヒーロースター代表。南房総でコーヒー焙煎業を営みながら、2023年よりAIに傾倒。数々のボットシステムを自ら構築する。本業の業務システムにAIを取り入れた「Insight Scope」をはじめ、製造管理工程を記録するアプリや、店舗のSNS反響を可視化するカウンターアプリなど、現場に必要なツールを次々と実装。常に新たなアプリを開発し続けている。",
    msg: "「想像を具現化する喜びを、一緒に。」\n\n僕は非エンジニアです。「私はエンジニアではありません」──今はもう必要ないかもしれませんが、AIに向かってこのプロンプトを何度入力したことでしょうか。\n\n大工の腕前がなくたってDIYで小屋を造れるように。プロサーファーでなくたって、限られた時間で心から波乗りを楽しめるように。エンジニアでなくたって、自分の手でアプリを開発できる時代です。\n\nAIは既にインフラとして私たちの社会基盤となっています。どこかブラックボックスに感じるその技術をぐっと手元に引き寄せて、想像を具現化する喜びを一緒に楽しみましょう！",
    photo: "/images/nobuaki_motozawa.jpg",
    badge: "@ Minami Boso",
    links: [
      { label: "Web", href: "https://botarhythm.com/" },
      { label: "Instagram", href: "https://www.instagram.com/botarhythm/" },
      { label: "Note", href: "https://note.com/botarhythm" },
    ],
  },
  {
    nameEn: "Akira Tsukakoshi",
    nameJp: "塚越 暁",
    role: "Facilitator · つくるを遊ぶ人",
    tagline: "「失敗」も楽しさの一部。\nつくるを遊ぶ。",
    bio: "原っぱ大学ガクチョー。野山で遊び、AIに熱中。2025年からは自らの秘書を作ろうとするも思うようなものがなかなかできなかったが、2026年1月より自社の業務支援システム「Harappa Management Cockpit」を開発、運用する。",
    msg: "「とにかくやってみること。それがすべて」\n\nもっちゃんと同様、僕も非エンジニアです。でもこの1年、AIと一緒にデジタルでものづくりをしまくりました。その多くが失敗で、時間ばかり溶けて行ったのは事実だけれど。自分の欲しい何かが形になる喜びはリアルだろうとデジタルだろうと関係なく、嬉しい。この喜びこそが僕の行動の源泉。\n\nAIの進化によって、僕たちはこの喜びと作りたいという欲求さえあれば本当に、本当に、自分たちの欲しいものを生み出せる。この実感に日々、興奮しています。\n\n手を動かすことで広がる世界が目の前に広がっています。一緒に、変化の時代を楽しみましょう！",
    photo: "/images/83282432bdcaa2c8.jpg",
    photoPosition: "center 75%",
    badge: "@ Zushi",
    links: [
      { label: "Web", href: "https://harappa-daigaku.jp/" },
      { label: "Instagram", href: "https://www.instagram.com/harappa_daigaku/" },
      { label: "Note", href: "https://note.com/harappa_gakucho" },
    ],
  },
];

export default function Guides() {
  return (
    <section id="guides" className="resp-section" style={{ padding: "140px 0", background: "var(--paper-warm)" }}>
      <div className="resp-container" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ marginBottom: 64, maxWidth: 760 }}>
          <div style={{
            fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 14,
            color: "var(--terracotta)", letterSpacing: "0.1em", marginBottom: 12,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ width: 24, height: 1, background: "var(--terracotta)", display: "inline-block" }} />
            06 / Guides
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 20, color: "var(--sea)", marginBottom: 8 }}>Your Two Companions.</div>
          <h2 style={{
            fontFamily: "var(--font-serif)", fontWeight: 600,
            fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.3,
            color: "var(--sea-deep)", margin: "0 0 24px", letterSpacing: "-0.01em",
          }}>
            案内人。
          </h2>
          <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)" }}>
            AIとの共創を実践してきたノンエンジニアの二人が、この場を企画・運営します。<br />
            教える人ではなく、隣で同じように手を動かす仲間として。
          </p>
        </div>

        {guides.map((g, i, arr) => (
          <div key={g.nameEn} className="resp-grid" style={{
            display: "grid",
            gridTemplateColumns: "0.9fr 1.4fr",
            gap: 56,
            padding: "56px 0",
            borderBottom: i < arr.length - 1 ? "1px solid var(--line-soft)" : "none",
            alignItems: "start",
          }}>
            {/* Portrait */}
            <div style={{ aspectRatio: "4/5", position: "relative", overflow: "hidden" }}>
              <Image src={g.photo} alt={g.nameJp} fill style={{ objectFit: "cover", objectPosition: g.photoPosition ?? "center" }} />
              <div style={{
                position: "absolute", bottom: 16, left: 16,
                background: "var(--paper)", padding: "6px 12px",
                fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13,
                color: "var(--sea-deep)", border: "1px solid var(--line)",
              }}>{g.badge}</div>
            </div>

            {/* Info */}
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 18, color: "var(--terracotta)" }}>{g.nameEn}</div>
              <div style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: 38, color: "var(--sea-deep)", margin: "4px 0 4px", letterSpacing: "0.02em" }}>{g.nameJp}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: 12, letterSpacing: "0.1em", color: "var(--ink-soft)", marginBottom: 24, textTransform: "uppercase" }}>{g.role}</div>
              <p style={{
                fontFamily: "var(--font-serif)", fontSize: 22, lineHeight: 1.6,
                color: "var(--sea-deep)", margin: "0 0 24px", fontWeight: 500,
                borderLeft: "2px solid var(--terracotta)", paddingLeft: 18,
                whiteSpace: "pre-line",
              }}>{g.tagline}</p>
              <p style={{ fontSize: 15, lineHeight: 2, color: "var(--ink-soft)", margin: "0 0 16px" }}>{g.bio}</p>
              <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
                {g.links.map(({ label, href }) => (
                  <Link key={label} href={href} target="_blank" rel="noopener" style={{
                    fontFamily: "var(--font-sans)", fontSize: 12, letterSpacing: "0.06em",
                    color: "var(--ink-soft)", textDecoration: "none",
                    borderBottom: "1px solid var(--line)", paddingBottom: 1,
                  }}>{label}</Link>
                ))}
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 14, color: "var(--terracotta)", marginBottom: 8 }}>— Message to Cohort 01</div>
              <p style={{
                fontSize: 14, lineHeight: 2, color: "var(--ink-soft)",
                background: "var(--paper)", padding: 24,
                border: "1px solid var(--line-soft)", margin: 0, whiteSpace: "pre-line",
              }}>{g.msg}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
