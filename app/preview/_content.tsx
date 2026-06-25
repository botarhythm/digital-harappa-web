// =============================================================================
// プレビュー3案（A/B/C）共通コンテンツ
// すべて「第2期 本募集」フレーミング。第1期の人物・シーン写真はダミー扱い。
// 第0期の制作物画像（/works/*.png）は実在アセットを使用。
// 真実の源: README「運用メモ」/ 各コンポーネント。差し替え時は本ファイルを更新。
// =============================================================================

export const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfwEmw1Cy6dneceC_bCtc6RvYdbI8x8mWVnUtNE5qgIOJb1pQ/viewform";

export const BEHIND_URL = "/behind/";

// --- Hero -------------------------------------------------------------------
export const hero = {
  badge: "第2期 募集中",
  badgeSub: "COHORT 02 OPEN",
  tagline: "Bridging the Gap between Vision and Reality.",
  titleLines: ["「思考」と「実装」の", "距離をゼロにする。"],
  emphasis: "ゼロにする",
  lead:
    "描いたビジョンを、誰かに託すのはもう終わり。消費者から創造者へ、評価者から実験者へ。AIと共に自らの手で世界を記述する仲間よ、集まれ。",
  // ① VIBES CODING の定義（本人の言葉 / 全案で前面に）
  vibes:
    "ひとりで画面に向かう VIBE に、もうひとりが加わると VIBES になる。\n人・人・AI で、熱量を交換する。",
  primaryCta: "第2期に申し込む",
  secondaryCta: "第0期の制作物を見る",
  stats: [
    { label: "NEXT COHORT", val: "第2期 / 2026年9月開校" },
    { label: "FIELD", val: "逗子 × 南房総" },
    { label: "DURATION", val: "1ヶ月 Sprint" },
  ],
};

// --- 第2期 日程・募集要項 ----------------------------------------------------
export const cohort2 = {
  status: "第2期 本募集",
  openingDate: "2026/9/5（土）",
  openingPlace: "神奈川県逗子市",
  closingDate: "2026/10/3（土）",
  closingPlace: "千葉県南房総市",
  time: "10:00–17:00",
  fee: "55,000円",
  feeSub: "税込 / エンジニア経験不要",
  capacity: "定員 15名",
  capacitySub: "最少催行：6名 / 審査あり",
  // ④ 申込前の安心メッセージ（本人の言葉）
  reassure:
    "できなくていい。失敗を価値として認め合う場の空気を、一緒につくる。先生はいません。隣で手を動かす仲間です。",
};

export const specs = [
  { label: "Opening Day", val: cohort2.openingDate, sub: `${cohort2.time}\n${cohort2.openingPlace}` },
  { label: "Closing Day", val: cohort2.closingDate, sub: `${cohort2.time}\n${cohort2.closingPlace}` },
  { label: "Fee", val: cohort2.fee, sub: "税込\nエンジニア経験不要" },
  { label: "Capacity", val: cohort2.capacity, sub: "最少催行：6名\n審査あり" },
];

export const conditions = [
  "AIを使って仲間と楽しみながらものづくりをやってみたい方",
  "日常的にAIを触っている方（バイブコーディングの経験は不問）",
  "オープニング・クロージング両日、リアル参加ができる方",
  "ご自身のPCをお持ちで、両日に持参できる方",
  "claude pro プランなどAI各社のいずれかの有料プランに加入できる方",
];

export const howToApply = [
  "フォームに入力",
  "事務局より審査のうえ、参加了承のご連絡と参加費お支払いのご案内",
  "記載のお支払い締切までにご決済ください",
  "お支払いをもちまして、参加確定",
  "開催1週間前をめどにDiscordコミュニティにご招待します",
];

// --- Context ----------------------------------------------------------------
export const context = {
  en: "Two Bases, One Sea.",
  title: ["2つの拠点、", "1つの海。"],
  lead:
    "「原っぱ」の精神が根付く街、逗子。そこから海を隔てた対岸、南房総。物理的な距離はあっても、デジタルの海に境界線はありません。",
  bases: [
    { place: "Zushi", sub: "逗子 / 神奈川", desc: "家族と原っぱで遊んだその延長で、AIと向き合う。日常の中に「つくる」を取り戻す拠点。" },
    { place: "M. Boso", sub: "南房総 / 千葉", desc: "廃校をリノベーションした校舎などで実施。海風に当たりながら集中して実装する非日常。" },
    { place: "Online", sub: "Discord / Anywhere", desc: "3週間のVibe Coding期間は、互いの試行錯誤のログを共有する実験場として機能する。" },
  ],
};

// --- Insight ----------------------------------------------------------------
export const insight = {
  en: "Why You. Why Now.",
  title: ["なぜ今、", "あなたがやるのか。"],
  body: [
    "あなたは既に、高い解像度で課題が見えているはずです。あとは「作る」だけ。",
    "これまではエンジニアに依頼するか、諦めるしかありませんでした。しかし、Vibe Coding（AIとの共創）の登場で、ルールは変わりました。",
    "コードが書けなくても、論理と情熱があれば、アプリケーションはあなたの言葉から直接生まれます。",
  ],
  punch: "これは「プログラミング学習」ではありません。あなたの「実行力の獲得」です。",
  note: "AIは一瞬で形にする。けれど「これでいいか」を決められるのは、あなただけ。\n検索で答えを探すのではなく、対話で問いの解像度を上げていく——\nまず手を動かし、自分の「つくりたい」を立ち上げる一歩を。",
  noteEn: "— first, get your hands dirty.",
};

// --- Curriculum -------------------------------------------------------------
export const curriculum = {
  en: "One Month Sprint.",
  title: ["思考の速度で、", "モノを作る。"],
  lead: "1ヶ月、3つのフェーズ。点火し、走り続け、世に放つ。完成度は問わない。けれど必ず、自分の手でURLを生む。",
  phases: [
    {
      num: "01",
      en: "Phase 01 — Ignition",
      name: "点火",
      when: "Day1・逗子 9/5(土)",
      body: [
        "自らのPCに環境を構築。基本的な操作方法を学んだうえで、その日のうちにプロトタイプを動かします。",
        "夜、時間のある方は焚火を囲んで「どのような世界を作りたいか」を語り合いましょう。",
      ],
    },
    {
      num: "02",
      en: "Phase 02 — Vibe Coding",
      name: "習慣化",
      when: "3 Weeks · Online + 拠点",
      body: [
        "日常業務の中で、AIを相棒にする習慣をインストールする。Discord上のコミュニティは、互いのコードではなく「試行錯誤のログ」を共有する実験場。",
        "逗子・南房総エリアのメンバーは、オフラインで集まるのもいい。手を動かす者同士、勝手に火がつく。",
      ],
    },
    {
      num: "03",
      en: "Phase 03 — Deployment",
      name: "放つ",
      when: "Final Day・南房総 10/3(土)",
      body: [
        "最終の成果発表の日。自らの成長を実感し、新しい旅路が始まる。完成度は問わない。しかし、必ず「世の中に公開（デプロイ）」する。",
        "自らの手でURLを生み出した事実が、あなたのマインドセットを不可逆的に変える。",
      ],
    },
  ],
};

// --- Works（受講生の制作物 / 実在画像） --------------------------------------
// 公開方針: 第0期・第1期を併記し【第1期を上段】に表示する。
// ★公開時TODO: 第1期の制作物が集まったら、cohort: "第1期" を付けて【この配列の先頭】に
//   追加する（先頭＝上段表示）。cohort 未指定のアイテムは「第0期」として表示される。
//   画像は public/works/ に配置。更新すると A/B/C 全案に一括反映。
export const works: { img: string; name: string; by: string; tag: string; desc: string; cohort?: string }[] = [
  { img: "/works/1.png", name: "めんこスカウター", by: "by シンジ", tag: "physical, smart phone, playful", desc: "床の振動でめんこの強さを計測・記録するアプリ。強さはランキング形式で記録され、経年の変化も画像つきで保存できる。" },
  { img: "/works/3.png", name: "Advanced AI-partner", by: "by かいと（10歳）", tag: "AI, Antigravity", desc: "LLMのAPIを使わず、ルール・データテーブル・Web検索でAIらしい対話を実現。AIの仕組みそのものを問い直す意欲作。" },
  { img: "/works/4.png", name: "Diet Tracker 食事帳", by: "by なおこ", tag: "Life tool, log", desc: "目標・体調・アレルギー情報から1日のカロリーと献立を提案。食事記録や常備食材管理も実装。" },
  { img: "/works/7.png", name: "ANOMI", by: "by まこりん", tag: "AI, RAG", desc: "36枚のオラクルカードの詩と解釈をRAGで学習。対話を積み重ねることで持ち主の「第二の脳」へと育つ。" },
  { img: "/works/11.png", name: "般若心経生態系", by: "by としたん", tag: "bot, website, sns", desc: "ツンデレAIキャラ「アーン」が西洋哲学を交えて案内。おみくじ・音楽・SNS自動投稿など多彩な機能を搭載。" },
  { img: "/works/12.png", name: "経費精算ツール", by: "by ジャック", tag: "Business tool", desc: "複数法人・カードが混在する経費精算を自動化。勘定科目ごとに仕分けて各社フォーマットのシートを自動生成。" },
];

// --- Voices（受講生の声） ----------------------------------------------------
// 公開方針: 第0期・第1期を併記し【第1期を上段】に表示する。
// ★公開時TODO: 第1期の参加者の声が集まったら、cohort: "第1期" を付けて【この配列の先頭】に
//   追加する。cohort 未指定は「第0期」として表示。更新すると A/B/C 全案に一括反映。
export const voices: { initial: string; name: string; meta: string; body: string; cohort?: string }[] = [
  { initial: "J", name: "ジャックさん", meta: "50代・会社経営", body: "AIの進化スピードが速すぎて、時代の流れから取り残されているという感覚があったのですが、この場に参加してようやく、キャッチアップできたと思えるようになりました。" },
  { initial: "H", name: "ひげさん", meta: "70代・自営業", body: "決まった課題を勉強するという形ではなく、それぞれがそれぞれの作りたいものを形にしていくという学びの場は非常に希少だと感じました。楽しかったし勉強になりました。" },
];

// --- Guides -----------------------------------------------------------------
export const guides = [
  {
    nameEn: "Nobuaki Motozawa",
    nameJp: "元沢 信昭",
    role: "Pacer · 「できる」を拡げる人",
    tagline: "仮説から実装までを高速回転。「できる」を拡げる。",
    quote: "南房総のコーヒー屋。AIの話でも、なんでもウェルカム。",
    bio: "ボタリズムコーヒーロースター代表。南房総でコーヒー焙煎業を営みながら、2023年よりAIに傾倒。本業の業務システムにAIを取り入れた「Insight Scope」をはじめ、現場に必要なツールを次々と実装。",
    photo: "/images/nobuaki_motozawa.jpg",
    badge: "@ Minami Boso",
  },
  {
    nameEn: "Akira Tsukakoshi",
    nameJp: "塚越 暁",
    role: "Facilitator · つくるを遊ぶ人",
    tagline: "「失敗」も楽しさの一部。つくるを遊ぶ。",
    quote: "教えない。願いのバトンを、緩やかに渡す。",
    bio: "原っぱ大学ガクチョー。野山で遊び、AIに熱中。2026年1月より自社の業務支援システム「Harappa Management Cockpit」を開発、運用する。",
    photo: "/images/83282432bdcaa2c8.jpg",
    badge: "@ Zushi",
  },
];

// --- Behind Story -----------------------------------------------------------
export const behind = {
  en: "History of VIBES CODING.",
  title: "ふたりの原っぱ。",
  lead: "逗子と南房総。海を隔てたふたりの歩みが、ひとつの「原っぱ」になるまで。土を分け合った日から、画面の中で波長が合うまでの記録です。",
  cta: "ビハインドストーリーを読む",
  // ⑤ 人間に残る領域（クロージングの余韻 / 本人の言葉）
  coda:
    "言語に還元されない、揺らぎ・心地よさ・営み。AIが進むほど、人にしか残らないものが、愛おしい。",
};

// --- ナビ項目 ---------------------------------------------------------------
export const nav = [
  { href: "#context", label: "Context" },
  { href: "#curriculum", label: "Curriculum" },
  { href: "#works", label: "Works" },
  { href: "#voices", label: "Voices" },
  { href: "#guides", label: "Guides" },
  { href: "#story", label: "Story" },
];
