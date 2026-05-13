"use client";
import Image from "next/image";
import { useState } from "react";

const works = [
  { img: "/works/1.png",  landscape: false, tag: "physical, smart phone, playful, Antigravity",        name: "めんこスカウター",          by: "by シンジ",        desc: "スマートフォンのセンサーを活用。床の振動でめんこの強さを計測・記録するアプリ。強さはランキング形式で記録されるとともに、経年の変化も画像つきで保存できる。" },
  { img: "/works/3.png",  landscape: true,  tag: "AI, Antigravity",                                    name: "Advanced AI-partner",       by: "by かいと（10歳）", desc: "LLMのAPIを使わず、ルール・データテーブル・Web検索を組み合わせてAIらしい対話を実現。しりとりやじゃんけんも可能で、AIの仕組みそのものを問い直す意欲作。" },
  { img: "/works/4.png",  landscape: false, tag: "Life tool, log, Claude Code",                        name: "Diet Tracker 食事帳",       by: "by なおこ",        desc: "ダイエットを実現するための記録アプリ。目標・体調・アレルギー情報から1日のカロリーと献立を提案。食事記録や常備食材管理も実装。" },
  { img: "/works/5.png",  landscape: true,  tag: "Business tool, log, AI, Claude Code",               name: "対話からの文章作成ツール",  by: "by はまのり",      desc: "自身の著作物や過去の成果物をAIに読み込ませ、独自の文体と専門知識を反映したアウトプットを生成。単なる情報生成を超えたパーソナライズドAIアシスタント。" },
  { img: "/works/6.png",  landscape: true,  tag: "web site, portfolio, Manus",                         name: "個人ポートフォリオサイト",  by: "by みほこ",        desc: "これまで存在しなかった本人のポートフォリオサイトを製作。サイト製作とあわせて、新しいパッケージプログラムを開発し、サイトに掲載。" },
  { img: "/works/7.png",  landscape: false, tag: "AI, Claude Code, Antigravity",                      name: "ANOMI",                     by: "by まこりん",      desc: "36枚のオラクルカードの詩と解釈をRAGで学習。問いかけに応じてAIが独自の読みを生成し、対話を積み重ねることで持ち主の「第二の脳」へと育っていく。" },
  { img: "/works/8.jpg",  landscape: false, tag: "game, story, Claude Code",                           name: "もう一つの人生を生きる",    by: "by カズミ",        desc: "紀元前30世紀から22世紀まで、好きな時代・国・境遇を選んでもう一つの人生を歩むシミュレーション。Claudeが毎月の出来事を物語として生成する。" },
  { img: "/works/9.jpg",  landscape: false, tag: "Life tool, playful, Antigravity, Claude Code",      name: "POSITIVE SHOWER",           by: "by じぞー",        desc: "ボタンを押すだけで何でも100%肯定するポジティブな言葉のシャワーを浴びられるアプリ。精神的に疲れた時の自己肯定支援ツール。" },
  { img: "/works/10.jpg", landscape: false, tag: "Life tool, log, Google calendar, Claude Code",      name: "ヨテイヌ",                  by: "by RYU",           desc: "テキストで入力した予定をAIが解析し、自動でGoogleカレンダーに登録。日程調整の手間をゼロにするスケジュール管理ツール。" },
  { img: "/works/11.png", landscape: false, tag: "bot, website, sns, Antigravity",                    name: "般若心経生態系",            by: "by としたん",      desc: "般若心経をテーマに、ツンデレAIキャラ「アーン」が西洋哲学を交えて案内。おみくじ・音楽・SNS自動投稿など多彩な機能を搭載。" },
  { img: "/works/12.png", landscape: true,  tag: "Business tool, Antigravity",                        name: "経費精算ツール",            by: "by ジャック",      desc: "複数法人・カードが混在する経費精算を自動化。カード明細とGoogleカレンダーを連携し、勘定科目ごとに仕分けて各社フォーマットのシートを自動生成。" },
  { img: "/images/bouningen.png", landscape: true, tag: "game, action",                              name: "逃げろ！棒人間",            by: "by たつさん", desc: "お子様と一緒にAIとの要件定義に取り組みながらバイブコーディングで作成した鬼ごっこ的ゲーム。色付きの棒人間たちが、隠れたりアイテムを駆使したりして、鬼から逃げ切るアクションゲーム。" },
];

const INITIAL_COUNT = 3;

function WorkCard({ w }: { w: typeof works[number] }) {
  return (
    <div style={{
      background: "var(--paper)",
      border: "1px solid var(--line-soft)",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
    }}>
      <div style={{
        position: "relative", aspectRatio: "3/4", overflow: "hidden",
        background: w.landscape ? "var(--paper-deep)" : undefined,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Image
          src={w.img}
          alt={w.name}
          fill
          unoptimized
          style={{
            objectFit: w.landscape ? "contain" : "cover",
            objectPosition: w.landscape ? "center" : "top",
          }}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div style={{ padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: 6 }}>
        <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: 18, color: "var(--sea-deep)", lineHeight: 1.4, margin: 0 }}>{w.name}</h3>
        {w.by && (
          <div style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "var(--ink-soft)", letterSpacing: "0.04em" }}>{w.by}</div>
        )}
        {w.desc && (
          <p style={{ fontSize: 13, lineHeight: 1.85, color: "var(--ink-soft)", margin: "4px 0 0" }}>{w.desc}</p>
        )}
        {w.tag && (
          <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 11, color: "var(--terracotta)", marginTop: 8 }}>{w.tag}</div>
        )}
      </div>
    </div>
  );
}

export default function Works() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? works : works.slice(0, INITIAL_COUNT);

  return (
    <section id="works" className="resp-section" style={{ background: "var(--paper-warm)", padding: "140px 0" }}>
      <div className="resp-container" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ marginBottom: 40, maxWidth: 760 }}>
          <div style={{
            fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 14,
            color: "var(--terracotta)", letterSpacing: "0.1em", marginBottom: 12,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ width: 24, height: 1, background: "var(--terracotta)", display: "inline-block" }} />
            04 / Works
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 20, color: "var(--sea)", marginBottom: 8 }}>Built by Cohort 00.</div>
          <h2 style={{
            fontFamily: "var(--font-serif)", fontWeight: 600,
            fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.3,
            color: "var(--sea-deep)", margin: "0 0 24px", letterSpacing: "-0.01em",
          }}>
            第0期の<br />受講者制作物。
          </h2>
          <p style={{ fontSize: 17, lineHeight: 2, color: "var(--ink-soft)" }}>
            非エンジニアの参加者が、AIと対話しながら1ヶ月で動かしたプロダクトたち。<br />
            完成度ではなく「URLを生み出した事実」が、ここに残っています。<br />
            <span style={{ fontSize: 14, color: "var(--ink-soft)", opacity: 0.8 }}>
              ※ ここに掲載しているのは、第0期に生まれた数多くの制作物のうち、ごく一部です。
            </span>
          </p>
        </div>

        <div className="resp-grid-3" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
        }}>
          {visible.map((w) => (
            <WorkCard key={w.img} w={w} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button
            onClick={() => setExpanded(v => !v)}
            style={{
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
            }}
          >
            {expanded ? "制作物を折りたたむ" : "制作物をもっとみる"}
            <span style={{ fontFamily: "var(--font-display)", fontSize: 18, lineHeight: 1 }}>
              {expanded ? "↑" : "↓"}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
