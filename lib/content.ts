import type { LucideIcon } from "lucide-react";
import { Globe, Bot, Wrench } from "lucide-react";

/** サイト名・表示名（公開前に自分の名前やブランド名に差し替えてください） */
export const site = {
  name: "AI Business Lab",
  tagline: "Web制作とAIを学びながら、小さく形にしていくフリーランス",
};

export const navLinks = [
  { href: "#services", label: "サービス" },
  { href: "#log", label: "学習ログ" },
  { href: "#future", label: "今後の提供" },
  { href: "#profile", label: "プロフィール" },
  { href: "#contact", label: "SNS・相談" },
] as const;

export const hero = {
  catch: "小さく始めるWebと、これからのAI",
  sub:
    "難しいことは抜きにして、『まずは形にする』ところからお手伝いします。\n個人事業主や小さなチーム向けに、WebサイトとAI活用の第一歩を一緒に作っていきます。",
  ctaPrimary: "XのDMで相談する",
  /** ご自身の X プロフィールURLに差し替え（DMはプロフィールから送ってもらう想定） */
  ctaPrimaryUrl: "https://x.com/HamashimaH23535",
  ctaSecondary: "サービスを見る",
};

export type ServiceItem = {
  title: string;
  badge?: string;
  description: string;
  icon: LucideIcon;
};

/** サービスセクション先頭に表示するリード文 */
export const servicesLead = [
  "LP制作やサービスページ構築を中心に、実装・レイアウト調整・導線設計を意識した制作が可能です。",
  "既存LPの修正やテンプレートを活用した制作など、スピード感を持った対応を得意としています。",
] as const;

export const services: ServiceItem[] = [
  {
    title: "Webサイト / ポートフォリオ制作",
    badge: "習得中・対応開始",
    description:
      "Next.js や Tailwind CSS などモダンな技術を学びながら、シンプルで見やすいポートフォリオや LP を制作します。個人向け・小規模事業者向けから対応していく予定です。",
    icon: Globe,
  },
  {
    title: "AI×Webサイトの導入サポート",
    badge: "準備中",
    description:
      "将来的には、サイト上のAIチャットボットや問い合わせ自動化など「AIを組み合わせたサイト」を提供していきます。現在はエージェント・自動化を学び、自分のサイトで実験しながらノウハウを蓄積中です。",
    icon: Bot,
  },
  {
    title: "小規模案件のサポート",
    badge: "学習スキル活用",
    description:
      "大規模開発ではなく、「まず形にしたい」「小さく試したい」方向けに、学習中の技術を活かしたサポートからスタートします。内容はご相談のうえ、無理のない範囲で進めます。",
    icon: Wrench,
  },
];

export const learningLog = {
  intro:
    "現在インプットしている技術と、手を動かしているプロジェクトです。更新しながら積み上げていきます。",
  technologies: [
    "Next.js（App Router）",
    "TypeScript",
    "Tailwind CSS",
    "React",
    "生成AI・AIエージェントの基礎",
    "API連携・フォーム・デプロイ（Vercel 等）",
  ],
  projects: [
    {
      title: "このポートフォリオサイト",
      desc: "LP構成・ガラス風UI・スクロールアニメーション・Server Actions などを試行中。",
      status: "制作・改善中",
    },
    {
      title: "AIチャット／自動化の実験",
      desc: "サイトへの組み込みを想定し、プロンプト設計やツール連携を学習中。",
      status: "学習・プロトタイプ",
    },
  ],
} as const;

export const futureServices = {
  intro:
    "スキルと実績が積み上がったあとに、受けたい仕事のイメージです。今すぐの受注範囲とは限りません。",
  items: [
    {
      title: "コーポレート・サービス紹介サイト",
      desc: "信頼感のある構成と更新しやすい実装で、事業の顔となるサイトづくり。",
    },
    {
      title: "LP・キャンペーン用1ページ",
      desc: "訴求を整理し、読みやすくコンバージョンしやすい1枚ページ。",
    },
    {
      title: "AI付きWeb（チャット・FAQ自動化）",
      desc: "訪問者サポートや問い合わせ前の一次対応を、サイト内で補助する仕組み。",
    },
    {
      title: "継続的な小さな改修・相談",
      desc: "既存サイトの文言差し替え、軽微な追加、技術選定のアドバイスなど。",
    },
  ],
} as const;

export const profile = {
  headline: "学びながら、誠実に向き合う制作・サポート。",
  bio: [
    "フリーランスとして、Web制作とAI関連のスキルを伸ばしながら案件に繋げていきたいと考えています。",
    "まだすべてにおいて熟練しているわけではありませんが、「小さく始める」「一緒に試す」スタンスで、個人事業主様・小規模事業者様との相性を大切にしたいです。",
  ],
  experience: [
    "（例）学習・個人開発に集中し本サイトを公開",
    "（例）〇〇の経験・バイト・職歴があれば記載",
    "※公開前に実際の経歴に差し替えてください",
  ],
  learningAreas: [
    "フロントエンド（React / Next.js）",
    "UIデザイン・情報の見せ方",
    "AI API・エージェントの活用パターン",
  ],
  skills: [
    "Next.js",
    "Tailwind CSS",
    "TypeScript",
    "レスポンシブレイアウト",
    "Git / GitHub",
  ],
  vision:
    "クライアント様の「まずここから」に寄り添い、無理な約束はせず、できることから一緒に形にしていきたいです。ご相談は X の DM からお待ちしています。",
};

export const contact = {
  sectionTitle: "お仕事のご相談について",
  dmLead: [
    "LP制作・修正・ノーコードツール（UTAGE / STUDIO）を活用したページ構築など対応可能です。",
    "お気軽にご相談ください。",
    "案件のご相談・見積の雰囲気聞き・「こんなことできますか？」など、お気軽に X（Twitter）の DM からご連絡ください。返信にお時間をいただく場合があります。",
  ] as const,
  social: [
    {
      label: "X（Twitter）",
      href: "https://x.com/HamashimaH23535",
      description: "DMでご相談ください",
      primary: true,
    },
    {
      label: "GitHub",
      href: "https://github.com/your_handle",
      description: "学習・制作物の公開（予定含む）",
    },
  ] as const,
  note: "※ URL はダミーです。公開前にご自身のアカウントへ差し替えてください。",
};
