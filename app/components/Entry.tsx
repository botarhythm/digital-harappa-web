import Link from "next/link";

const specs = [
  { label: "Opening Day", val: "2026年6月14日(日)", sub: "10:00–17:00｜神奈川県逗子市" },
  { label: "Closing Day",  val: "2026年7月11日(土)", sub: "10:00–17:00｜千葉県南房総市" },
  { label: "Fee",          val: "55,000円（税込）",  sub: "エンジニア経験不要" },
  { label: "Capacity",     val: "定員 15名",          sub: "最少催行：6名｜審査あり" },
];

const conditions = [
  "AIを使って仲間と楽しみながらものづくりをやってみたい方",
  "日常的にAIを触っている方（バイブコーディングの経験は不問）",
  "オープニング・クロージング両日、リアル参加ができる方",
  "ご自身のPCをお持ちで、両日に持参できる方",
];

export default function Entry() {
  return (
    <section id="apply" style={{
      background: "var(--sea-deep)",
      color: "var(--paper)",
      padding: "140px 0",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background photo */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('/images/photo-tatami-work.jpg')",
        backgroundSize: "cover", backgroundPosition: "center",
        opacity: 0.18,
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(23, 48, 64, 0.85), rgba(23, 48, 64, 0.95))",
      }} />

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "0 32px", position: "relative", zIndex: 1, textAlign: "center" }}>
        <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 22, color: "rgba(245, 239, 228, 0.7)", marginBottom: 12 }}>
          — Cohort 01 · Now Recruiting
        </div>
        <h2 style={{
          fontFamily: "var(--font-serif)", fontSize: "clamp(34px, 4.5vw, 56px)",
          fontWeight: 600, margin: "0 0 24px", color: "var(--paper)", lineHeight: 1.3,
        }}>
          第1期、はじまります。
        </h2>
        <p style={{ fontSize: 16, lineHeight: 2, color: "rgba(245, 239, 228, 0.82)", maxWidth: 600, margin: "0 auto 40px" }}>
          作りたい何かが既にある人も、まだ霧の中の人も。<br />
          手を動かしながら、一緒に輪郭を見つけにいきましょう。
        </p>

        {/* Specs grid */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0,
          maxWidth: 880, margin: "0 auto 32px",
          textAlign: "left",
          border: "1px solid rgba(245, 239, 228, 0.18)",
          background: "rgba(0,0,0,0.15)",
        }}>
          {specs.map(({ label, val, sub }, i) => (
            <div key={label} style={{
              padding: "28px 24px",
              borderRight: i < specs.length - 1 ? "1px solid rgba(245, 239, 228, 0.1)" : undefined,
            }}>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 12, color: "var(--terracotta)", marginBottom: 8, letterSpacing: "0.06em" }}>{label}</div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: 17, color: "var(--paper)", marginBottom: 6 }}>{val}</div>
              <div style={{ fontSize: 11, color: "rgba(245,239,228,0.55)", lineHeight: 1.6 }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Details block */}
        <div style={{
          maxWidth: 880, margin: "0 auto 40px",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0,
          border: "1px solid rgba(245, 239, 228, 0.18)",
          background: "rgba(0,0,0,0.15)",
          textAlign: "left",
        }}>
          {/* 開催日程 */}
          <div style={{ padding: "28px 32px", borderRight: "1px solid rgba(245,239,228,0.1)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 12, color: "var(--terracotta)", marginBottom: 14, letterSpacing: "0.06em" }}>Schedule</div>
            <div style={{ fontSize: 13, color: "rgba(245,239,228,0.85)", lineHeight: 2.2 }}>
              <div><span style={{ color: "var(--terracotta)" }}>Opening</span>　2026年6月14日（日）10:00–17:00</div>
              <div style={{ paddingLeft: 56, fontSize: 11, color: "rgba(245,239,228,0.5)", marginTop: -4, marginBottom: 8 }}>神奈川県逗子市</div>
              <div><span style={{ color: "var(--terracotta)" }}>Closing</span>　2026年7月11日（土）10:00–17:00</div>
              <div style={{ paddingLeft: 56, fontSize: 11, color: "rgba(245,239,228,0.5)", marginTop: -4, marginBottom: 8 }}>千葉県南房総市</div>
              <div style={{ fontSize: 11, color: "rgba(245,239,228,0.45)", marginTop: 4 }}>※ 開催期間中はDiscordコミュニティでの相互交流で実施</div>
            </div>
          </div>

          {/* お申し込み条件 */}
          <div style={{ padding: "28px 32px" }}>
            <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 12, color: "var(--terracotta)", marginBottom: 14, letterSpacing: "0.06em" }}>Requirements</div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {conditions.map((c, i) => (
                <li key={i} style={{ display: "flex", gap: 10, fontSize: 13, color: "rgba(245,239,228,0.85)", lineHeight: 1.7 }}>
                  <span style={{ color: "var(--terracotta)", flexShrink: 0, marginTop: 2 }}>—</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div style={{ fontSize: 11, color: "rgba(245,239,228,0.45)", marginTop: 14 }}>※ エンジニア経験は一切不要です</div>
          </div>
        </div>

        {/* お申し込みの流れ・キャンセルポリシー */}
        <div style={{
          maxWidth: 880, margin: "0 auto 32px",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0,
          border: "1px solid rgba(245, 239, 228, 0.18)",
          background: "rgba(0,0,0,0.15)",
          textAlign: "left",
        }}>
          {/* お申し込みの流れ */}
          <div style={{ padding: "28px 32px", borderRight: "1px solid rgba(245,239,228,0.1)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 12, color: "var(--terracotta)", marginBottom: 14, letterSpacing: "0.06em" }}>How to Apply</div>
            <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                "フォームに入力",
                "事務局より審査のうえ、参加了承のご連絡と参加費お支払いのご案内",
                "記載のお支払い締切までにご決済ください",
                "お支払いをもちまして、参加確定",
                "開催1週間前をめどにDiscordコミュニティにご招待します",
              ].map((step, i) => (
                <li key={i} style={{ display: "flex", gap: 12, fontSize: 13, color: "rgba(245,239,228,0.85)", lineHeight: 1.7 }}>
                  <span style={{ color: "var(--terracotta)", flexShrink: 0, fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 15, marginTop: 1 }}>{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* キャンセルポリシー・問合せ */}
          <div style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: 28 }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 12, color: "var(--terracotta)", marginBottom: 14, letterSpacing: "0.06em" }}>Cancellation Policy</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "締切までに未入金の場合はキャンセルとみなします",
                  "ご入金後、開催2週間前までのキャンセルは100％返金",
                  "開催1週間前までは50％返金、以降は返金いたしません",
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", gap: 10, fontSize: 13, color: "rgba(245,239,228,0.85)", lineHeight: 1.7 }}>
                    <span style={{ color: "var(--terracotta)", flexShrink: 0, marginTop: 2 }}>—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 12, color: "var(--terracotta)", marginBottom: 10, letterSpacing: "0.06em" }}>Contact</div>
              <div style={{ fontSize: 13, color: "rgba(245,239,228,0.85)", lineHeight: 2 }}>
                <div>デジハラ事務局（担当：塚越）</div>
                <a href="mailto:info@harappa-daigaku.jp" style={{ color: "var(--terracotta)", textDecoration: "none", fontFamily: "var(--font-mono)", fontSize: 12 }}>
                  info@harappa-daigaku.jp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 締め切り */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ fontSize: 12, color: "rgba(245,239,228,0.5)", letterSpacing: "0.1em", fontFamily: "var(--font-sans)", marginBottom: 6 }}>APPLICATION DEADLINE</div>
          <div style={{ fontFamily: "var(--font-serif)", fontSize: 22, color: "var(--paper)" }}>2026年5月31日（日）23:59</div>
        </div>

        <Link href="https://forms.gle/NyhPPVYhdAuSDBEa6" target="_blank" rel="noopener" style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "18px 36px",
          background: "var(--terracotta)", color: "var(--paper)",
          textDecoration: "none", borderRadius: 999,
          fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 500,
          letterSpacing: "0.04em", border: "1px solid var(--terracotta)",
        }}>
          第1期エントリー / お知らせ希望 <span style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>→</span>
        </Link>
      </div>
    </section>
  );
}
