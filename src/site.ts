// サイト全体で使う情報。リンクや会社情報を変えるときは、ここだけ直す。
export const SITE = {
  name: '大人の手に職',
  url: 'https://otona-tenishoku.com',
  description:
    '40〜50代の女性が、在宅で一生続けられる「手に職」を見つけるためのメディア。ブランドリペアをはじめ、年齢に関係なく続けられる仕事を、実際の数字とともに紹介します。',
  author: {
    name: 'ありぽた（有本周平）',
    profile:
      'インターネット・SNS業界に約15年。オムロン株式会社で6年間会社員を経験したのち、2011年に独立。副業サロンを運営し、ブランドリペア講座の仕組みづくりを担当。著書『一億総バッタ時代』。',
  },
  company: {
    name: '株式会社リアランドネット',
    representative: '有本周平',
    address: '東京都渋谷区渋谷2-5-14 ミュゼ表参道703',
  },
  supervisor: {
    name: '小堀 潤',
    org: '合同会社Relix 代表／NPO法人チャレンジドリボーン協会 理事',
    profile: 'ブランドリペア歴8年。これまでにリペアして販売したブランド品は1,200品以上。現在も現役でリペア販売を続けている。',
  },
};

// 体験会の申込フォーム（UTAGE）。日程の更新はフォーム側で行う。
export const FORMS = {
  kanto: { label: '関東（新宿・練馬・埼玉）', url: 'https://sub.realandnet.online/event/SVdFBmfCb244/register' },
  kansai: { label: '関西（大阪・京都）', url: 'https://sub.realandnet.online/event/2XhwEakW8Ctc/register' },
};

export const CATEGORIES = [
  { name: 'ブランドリペア', slug: 'brand-repair' },
  { name: '在宅の仕事', slug: 'zaitaku' },
  { name: '手に職', slug: 'tenishoku' },
  { name: '安全な副業', slug: 'anzen' },
] as const;

// 写真（小堀さんのサイトに掲載中の実例。あとでこのサイト内に移す）
const U = 'https://top-quality-recolor.com/wordpress/wp-content/uploads';
export const IMG = {
  beforeAfterWallet: `${U}/2023/12/S__10231833-1024x1024.jpg`,
  workshop: `${U}/2023/08/S__7331845-1024x576.jpg`,
  redBefore: `${U}/2023/03/S__37969934-1014x1024.jpg`,
  redAfter: `${U}/2023/03/S__37969935-1024x1014.jpg`,
  chanelRow: `${U}/2023/04/S__38412291.jpg`,
  sourced: `${U}/2023/03/S__37953563-1024x576.jpg`,
  orangeSteps: `${U}/2023/06/S__2088963.jpg`,
  paintCompare: `${U}/2023/07/S__4882438-1024x642.jpg`,
};
