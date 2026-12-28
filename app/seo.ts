import type { Metadata } from 'next';

const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://ktaisei.github.io';
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '/official').replace(/\/$/, '');
export const siteName = '川上泰正 (Taisei Kawakami) | Portfolio';
export const homeDescription = '川上泰正（Taisei Kawakami）のポートフォリオ。AI・ナレッジグラフ・学習支援の研究、SecHack365での活動、Web・アプリの個人開発、技術記事を紹介します。';

export function siteUrl(path = '/') {
  return new URL(basePath + path, origin).toString();
}

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = siteUrl(path);
  const image = { url: siteUrl('/og.png'), width: 1730, height: 909, alt: siteName };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website', siteName, locale: 'ja_JP', url, title, description, images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
