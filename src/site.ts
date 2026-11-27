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
  { name: 'ブランドリペア', slug: 'brand-repair', desc: '中古ブランド品を直して販売する「ブランドリペア」の仕事内容、始め方、収益の実例を、現役の講師の監修で解説します。' },
  { name: '在宅の仕事', slug: 'zaitaku', desc: '40代・50代の女性が自宅で続けられる仕事を、初期費用や収入の目安とあわせて紹介します。' },
  { name: '手に職', slug: 'tenishoku', desc: '年齢に関係なく続けられる技術や資格を、身につけ方とあわせて紹介します。' },
  { name: '安全な副業', slug: 'anzen', desc: '怪しい副業や詐欺の見分け方、スクール選びで失敗しないためのポイントをまとめます。' },
] as const;

export const catSlug = (name: string) => CATEGORIES.find((c) => c.name === name)?.slug ?? 'brand-repair';

// 写真（LPで使っている高画質の写真。UTAGEのメディアに保存されているもの）
const S3 = 'https://utagesystem.s3.ap-northeast-1';
export const IMG = {
  workshop: `${S3}.amazonaws.com/FUbGSeflecYW/ZPctqW3PfHhH/wRxDXwU1TCTxgXxL4fxKHpvIWlkZDUfms17guYPV.png`,
  baLavender: `${S3}.wasabisys.com/FUbGSeflecYW/bi37nCbjN9vS.jpg`,
  baPinkZip: `${S3}.wasabisys.com/FUbGSeflecYW/AoFOIb0rQNcN.jpg`,
  baPinkBoy: `${S3}.wasabisys.com/FUbGSeflecYW/BEU8kXXtPNTa.jpg`,
  jun: `${S3}.amazonaws.com/FUbGSeflecYW/9xKofiIiPypq/T7SmRJeJPtVW5efOeGZU4f7elnAUQLKMkbfviCl1.jpg`,
  paintCompare: 'https://top-quality-recolor.com/wordpress/wp-content/uploads/2023/07/S__4882438-1024x642.jpg',
};
