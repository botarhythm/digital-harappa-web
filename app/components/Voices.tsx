"use client";
import { useState } from "react";

const voices = [
  { body: "AIの進化スピードが速すぎて、時代の流れから取り残されているという感覚があったのですが、この場に参加してようやく、キャッチアップできたと思えるようになりました。", initial: "J", name: "ジャックさん", role: "50代・会社経営" },
  { body: "決まった課題を勉強するという形ではなく、それぞれがそれぞれの作りたいものを形にしていくという学びの場は非常に希少だと感じました。楽しかったし勉強になりました。", initial: "H", name: "ひげさん", role: "70代・自営業" },
  { body: "AI開発は3〜4時間まとめて空けないと無理、というのがビフォーの状態だったんですけど、マルチタスクで開発を回すっていう感覚がつかめたことがすごい財産です。", initial: "H", name: "はまのりさん", role: "40代・会社経営" },
  { body: "いろんな人たちのアイデアにインスパイアされて、今の作品ができた。自分一人じゃできなかったこと。集合知が発揮できるような場の設計がありがたかったです。", initial: "T", name: "としたんさん", role: "50代・会社員" },
  { body: "AIとの作業や問答は割と孤独なのだけど、こうして周りに仲間がいること、周囲の皆さんの進捗やがんばりが見えることがとても心強かったです。皆さんがいなかったら心折れていました。", initial: "T", name: "たつさん", role: "50代・会社員" },
  { body: "できそうなことしかやらなくなって、怪我しなさそうなこと、合いそうなことしかやらなくなってきた中で、一人だったら絶対辞めてたと思うんですけど、頭をかきむしりながら実は楽しいということがあって。これをこれからも続けていきたいなと。", initial: "K", name: "ケイイチさん", role: "50代・会社経営" },
];

const INITIAL_COUNT = 2;

const btnStyle: React.CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 10,
  padding: "14px 32px",
  background: "transparent",
  color: "var(--sea-deep)",
  border: "1.5px solid var(--sea-deep)",
  borderRadius: 999,
  fontFamily: "var(--font-sans)",
  fontSize: 14,
  fontWeight: 500,
  letterSpacing: "0.04em",
  cursor: "pointer",
};

export default function Voices() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? voices : voices.slice(0, INITIAL_COUNT);

  return (
    <section id="voices" className="resp-section" style={{ padding: "140px 0", background: "var(--paper)" }}>
      <div className="resp-container" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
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

        <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32 }}>
          {visible.map((v) => (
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

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button onClick={() => setExpanded(v => !v)} style={btnStyle}>
            {expanded ? "参加者の声を折りたたむ" : "参加者の声をもっとみる"}
            <span style={{ fontFamily: "var(--font-display)", fontSize: 18, lineHeight: 1 }}>
              {expanded ? "↑" : "↓"}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
