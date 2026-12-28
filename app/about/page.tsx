import { pageMetadata, siteName, siteUrl } from '../seo';
export const metadata = pageMetadata('/about/', 'プロフィール・経歴 | ' + siteName, '川上泰正（Taisei Kawakami）のプロフィール、SecHack365での活動、研究・開発の経歴を紹介します。');
import profile from '../../content/profile.json';
import site from '../../content/site.json';
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteUrl('/about/'),
  mainEntity: {
    '@type': 'Person',
    '@id': siteUrl('/about/') + '#person',
    name: '川上泰正',
    alternateName: ['Taisei Kawakami', 'KTaisei'],
    url: siteUrl('/'),
    description: profile.biography,
    sameAs: ['https://github.com/KTaisei', 'https://qiita.com/KTaisei'],
  },
};
export default function About(){return <main className="inner-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData).replace(/</g, '\\u003c')}} /><a className="brand" href="/official/"><span>T</span> Taisei / PORTFOLIO</a><p className="section-kicker">ABOUT</p><h1>{site.aboutPageTitle}</h1><p className="person-name">川上 泰正 <small>Taisei Kawakami</small></p><p className="lead">{profile.biography}</p><div className="career">{site.careers.map(item=><><b key={`${item.period}-label`}>{item.period}</b><p key={`${item.period}-body`}>{item.description}</p></>)}</div><a className="text-link" href="/official/">← トップへ戻る</a></main>}
