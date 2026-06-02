import Link from "next/link";

async function getRemainingSeats(): Promise<number | null> {
  try {
    const res = await fetch(
      `https://docs.google.com/spreadsheets/d/1IOokcpSGglbc2i2vymAlACLZOtjB7eWLRoARBuHFCbs/export?format=csv&gid=53345339`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return null;
    const text = await res.text();
    const responseCount = (text.match(/^\d{4}\/\d{2}\/\d{2} /gm) ?? []).length;
    return Math.max(0, 15 - responseCount);
  } catch {
    return null;
  }
}

const specs: { label: string; val: string; sub: string }[] = [
  { label: "Opening Day", val: "2026/6/14（日）", sub: "10:00–17:00\n神奈川県逗子市" },
  { label: "Closing Day",  val: "2026/7/11（土）", sub: "10:00–17:00\n千葉県南房総市" },
  { label: "Fee",          val: "55,000円",        sub: "税込\nエンジニア経験不要" },
  { label: "Capacity",     val: "定員 15名",       sub: "最少催行：6名\n審査あり" },
];

// 第2期開催時に true へ変更すると、残り枠数表示と動的CTAが復活します。
const SHOW_REMAINING_SECTION = false;

const conditions = [
  "AIを使って仲間と楽しみながらものづくりをやってみたい方",
  "日常的にAIを触っている方（バイブコーディングの経験は不問）",
  "オープニング・クロージング両日、リアル参加ができる方",
  "ご自身のPCをお持ちで、両日に持参できる方",
  "claude pro プランなどAI各社のいずれかの有料プランに加入できる方",
];

export default async function Entry() {
  const remaining = SHOW_REMAINING_SECTION ? await getRemainingSeats() : null;
  return (
    <section id="apply" className="resp-section" style={{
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

      <div className="resp-container" style={{ maxWidth: 880, margin: "0 auto", padding: "0 32px", position: "relative", zIndex: 1, textAlign: "center" }}>
        {/* SOLD OUT バナー */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "6px 16px",
          background: "rgba(196, 117, 74, 0.15)",
          border: "1px solid rgba(196, 117, 74, 0.4)",
          borderRadius: 999,
          color: "var(--terracotta)",
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.08em",
          marginBottom: 24,
          backdropFilter: "blur(8px)",
        }}>
          COHORT 01 SOLD OUT
        </div>

        <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 22, color: "rgba(245, 239, 228, 0.7)", marginBottom: 12 }}>
          — Cohort 02 · Pre-Registration
        </div>
        <h2 style={{
          fontFamily: "var(--font-serif)", fontSize: "clamp(30px, 4.5vw, 56px)",
          fontWeight: 600, margin: "0 0 24px", color: "var(--paper)", lineHeight: 1.3,
        }}>
          第1期満員御礼。<br />第2期（2026年9月開校）<br className="resp-show" />優先案内を開始します。
        </h2>
        <p style={{ fontSize: 16, lineHeight: 2, color: "rgba(245, 239, 228, 0.82)", maxWidth: 640, margin: "0 auto 40px" }}>
          第1期（2026年夏）はご好評につき定員に達したため、<br className="resp-show" />お申し込みを締め切りました。<br />
          現在、第2期開校時の優先案内の登録を<br className="resp-show" />受け付けております。<br />
          第2期は以下の日程を予定しております。<br />
          9/5（土） オープニングDAY＠逗子<br />
          10/4（土） クロージングDAY＠南房総<br />
          ご希望の方は、下記よりご登録ください。
        </p>

        {/* 優先案内登録への直通CTA */}
        <div style={{ marginBottom: 64 }}>
          <Link href="https://docs.google.com/forms/d/e/1FAIpQLSfwEmw1Cy6dneceC_bCtc6RvYdbI8x8mWVnUtNE5qgIOJb1pQ/viewform" target="_blank" rel="noopener" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "20px 48px",
            background: "linear-gradient(135deg, var(--terracotta), #e05e36)",
            color: "var(--paper)",
            textDecoration: "none",
            borderRadius: 999,
            fontFamily: "var(--font-sans)",
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.06em",
            boxShadow: "0 20px 40px -15px rgba(196, 117, 74, 0.5)",
            border: "1px solid var(--terracotta)",
          }}>
            第2期優先案内に登録する <span style={{ fontFamily: "var(--font-display)", fontSize: 20 }}>→</span>
          </Link>
        </div>

        {/* 第1期 募集要項（参考情報） */}
        <div style={{ borderTop: "1px solid rgba(245, 239, 228, 0.15)", paddingTop: 48, marginTop: 40 }}>
          <div style={{
            fontFamily: "var(--font-serif)",
            fontSize: 18,
            fontWeight: 600,
            color: "rgba(245, 239, 228, 0.9)",
            marginBottom: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}>
            <span style={{ width: 24, height: 1, background: "rgba(245, 239, 228, 0.3)" }} />
            第1期 募集要項（参考情報）
            <span style={{ width: 24, height: 1, background: "rgba(245, 239, 228, 0.3)" }} />
          </div>

          <div style={{ opacity: 0.8 }}>

        {/* Specs grid */}
        <div className="resp-grid-4-2" style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0,
          maxWidth: 880, margin: "0 auto 32px",
          textAlign: "left",
          background: "var(--paper)",
          boxShadow: "0 24px 60px -24px rgba(0,0,0,0.4)",
        }}>
          {specs.map(({ label, val, sub }, i) => (
            <div key={label} className="resp-bottom-divider" style={{
              padding: "30px 24px",
              borderRight: i < specs.length - 1 ? "1px solid var(--line-soft)" : undefined,
            }}>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 10, letterSpacing: "0.06em" }}>{label}</div>
              <div style={{
                fontFamily: "var(--font-serif)", fontSize: 19, fontWeight: 600,
                color: "var(--sea-deep)", marginBottom: 8, lineHeight: 1.4,
                whiteSpace: "nowrap",
              }}>{val}</div>
              <div style={{
                fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.7,
                whiteSpace: "pre-line",
                wordBreak: "keep-all",
              }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Details block */}
        <div className="resp-grid-2" style={{
          maxWidth: 880, margin: "0 auto 24px",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0,
          background: "var(--paper)",
          boxShadow: "0 24px 60px -24px rgba(0,0,0,0.4)",
          textAlign: "left",
        }}>
          {/* 開催日程 */}
          <div className="resp-no-right-border resp-bottom-divider" style={{ padding: "32px 32px", borderRight: "1px solid var(--line-soft)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 16, letterSpacing: "0.06em" }}>Schedule</div>
            <div style={{ fontSize: 15, color: "var(--ink)", lineHeight: 2.0 }}>
              <div>
                <span style={{ color: "var(--terracotta)", fontWeight: 600, marginRight: 10, display: "inline-block", whiteSpace: "nowrap" }}>Opening</span>
                <span style={{ color: "var(--sea-deep)", fontWeight: 600, marginRight: 10, display: "inline-block", whiteSpace: "nowrap" }}>2026/6/14（日）</span>
                <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>10:00–17:00</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 2, marginBottom: 14 }}>神奈川県逗子市</div>
              <div>
                <span style={{ color: "var(--terracotta)", fontWeight: 600, marginRight: 10, display: "inline-block", whiteSpace: "nowrap" }}>Closing</span>
                <span style={{ color: "var(--sea-deep)", fontWeight: 600, marginRight: 10, display: "inline-block", whiteSpace: "nowrap" }}>2026/7/11（土）</span>
                <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>10:00–17:00</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 2, marginBottom: 14 }}>千葉県南房総市</div>
              <div style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 6, opacity: 0.85 }}>
                ※ 開催期間中はDiscordコミュニティでの相互交流で実施
              </div>
            </div>
          </div>

          {/* お申し込み条件 */}
          <div style={{ padding: "32px 32px" }}>
            <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 16, letterSpacing: "0.06em" }}>Requirements</div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {conditions.map((c, i) => (
                <li key={i} style={{ display: "flex", gap: 10, fontSize: 15, color: "var(--ink)", lineHeight: 1.85 }}>
                  <span style={{ color: "var(--terracotta)", flexShrink: 0, marginTop: 2, fontWeight: 600 }}>—</span>
                  <span style={{ minWidth: 0, flex: 1 }}>{c}</span>
                </li>
              ))}
            </ul>
            <div style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 16, opacity: 0.85 }}>※ エンジニア経験は一切不要です</div>
          </div>
        </div>

        {/* お申し込みの流れ・キャンセルポリシー */}
        <div className="resp-grid-2" style={{
          maxWidth: 880, margin: "0 auto 40px",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0,
          background: "var(--paper)",
          boxShadow: "0 24px 60px -24px rgba(0,0,0,0.4)",
          textAlign: "left",
        }}>
          {/* お申し込みの流れ */}
          <div className="resp-no-right-border resp-bottom-divider" style={{ padding: "32px 32px", borderRight: "1px solid var(--line-soft)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 16, letterSpacing: "0.06em" }}>How to Apply</div>
            <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                "フォームに入力",
                "事務局より審査のうえ、参加了承のご連絡と参加費お支払いのご案内",
                "記載のお支払い締切までにご決済ください",
                "お支払いをもちまして、参加確定",
                "開催1週間前をめどにDiscordコミュニティにご招待します",
              ].map((step, i) => (
                <li key={i} style={{ display: "flex", gap: 12, fontSize: 15, color: "var(--ink)", lineHeight: 1.85 }}>
                  <span style={{ color: "var(--terracotta)", flexShrink: 0, fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 18, fontWeight: 600, marginTop: 0 }}>{i + 1}.</span>
                  <span style={{ minWidth: 0, flex: 1 }}>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* キャンセルポリシー・問合せ */}
          <div style={{ padding: "32px 32px", display: "flex", flexDirection: "column", gap: 28 }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 16, letterSpacing: "0.06em" }}>Cancellation Policy</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  "締切までに未入金の場合はキャンセルとみなします",
                  "ご入金後、開催2週間前までのキャンセルは100％返金",
                  "開催1週間前までは50％返金、以降は返金いたしません",
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", gap: 10, fontSize: 15, color: "var(--ink)", lineHeight: 1.85 }}>
                    <span style={{ color: "var(--terracotta)", flexShrink: 0, marginTop: 2, fontWeight: 600 }}>—</span>
                    <span style={{ minWidth: 0, flex: 1 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "var(--terracotta)", marginBottom: 12, letterSpacing: "0.06em" }}>Contact</div>
              <div style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.85 }}>
                <div style={{ fontWeight: 500 }}>デジハラ事務局（担当：塚越）</div>
                <a href="mailto:info@harappa-daigaku.jp" style={{ color: "var(--terracotta)", textDecoration: "none", fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 500 }}>
                  info@harappa-daigaku.jp
                </a>
              </div>
            </div>
          </div>
        </div>

          </div>
        </div>

        {SHOW_REMAINING_SECTION && (
          <>
            {/* 残り枠数 / 定員満了 */}
            <div style={{ marginBottom: 40, marginTop: 64 }}>
              {remaining !== null && (
                remaining === 0 ? (
                  <div style={{
                    display: "inline-block",
                    marginTop: 20,
                    padding: "10px 28px",
                    background: "rgba(180, 60, 40, 0.25)",
                    border: "1px solid rgba(220,100,80,0.6)",
                    borderRadius: 999,
                  }}>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "rgb(255,160,140)", fontWeight: 600 }}>定員に達しました</span>
                  </div>
                ) : (
                  <div style={{
                    display: "inline-block",
                    marginTop: 20,
                    padding: "10px 28px",
                    background: remaining <= 3 ? "rgba(180, 60, 40, 0.25)" : "rgba(245,239,228,0.1)",
                    border: `1px solid ${remaining <= 3 ? "rgba(220,100,80,0.6)" : "rgba(245,239,228,0.25)"}`,
                    borderRadius: 999,
                  }}>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "rgba(245,239,228,0.7)", marginRight: 8 }}>残り</span>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: 28, fontWeight: 600, color: remaining <= 3 ? "rgb(255,160,140)" : "var(--paper)" }}>{remaining}</span>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "rgba(245,239,228,0.7)", marginLeft: 6 }}>名</span>
                  </div>
                )
              )}
            </div>

            {remaining === 0 ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <p style={{ fontSize: 14, color: "rgba(245,239,228,0.65)", margin: 0, lineHeight: 1.8 }}>
                  現在のお申し込みは第2期優先案内希望となります。
                </p>
                <Link href="https://docs.google.com/forms/d/e/1FAIpQLSfwEmw1Cy6dneceC_bCtc6RvYdbI8x8mWVnUtNE5qgIOJb1pQ/viewform" target="_blank" rel="noopener" style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  padding: "18px 36px",
                  background: "transparent", color: "var(--paper)",
                  textDecoration: "none", borderRadius: 999,
                  fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 500,
                  letterSpacing: "0.04em", border: "1px solid rgba(245,239,228,0.5)",
                }}>
                  第2期優先案内希望 <span style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>→</span>
                </Link>
              </div>
            ) : (
              <Link href="https://docs.google.com/forms/d/e/1FAIpQLSfwEmw1Cy6dneceC_bCtc6RvYdbI8x8mWVnUtNE5qgIOJb1pQ/viewform" target="_blank" rel="noopener" style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "18px 36px",
                background: "var(--terracotta)", color: "var(--paper)",
                textDecoration: "none", borderRadius: 999,
                fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 500,
                letterSpacing: "0.04em", border: "1px solid var(--terracotta)",
              }}>
                第2期優先案内希望 <span style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>→</span>
              </Link>
            )}
          </>
        )}
      </div>
    </section>
  );
}
