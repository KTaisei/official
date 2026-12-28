import { pageMetadata, siteName } from '../seo';
export const metadata = pageMetadata('/works/', '研究・開発実績 | ' + siteName, '川上泰正の研究・開発プロジェクト一覧。ナレッジグラフ、理解度推定、Stophone、注文管理システムなどを紹介します。');
import data from '../../content/projects.json';
export default function Works(){return <main className="inner-page"><a className="brand" href="/official/"><span>T</span> Taisei / PORTFOLIO</a><p className="section-kicker">WORKS</p><h1>Selected projects</h1><div className="work-page-list">{data.projects.map(p=><article key={p.title}><h2>{p.title}</h2><p>{p.description}</p><div>{p.tags.map(t=><em key={t}>{t}</em>)}</div><p><a className="text-link" href={`/official/works/${p.slug}/`}>{p.title.trim()} の詳細・技術記事を見る →</a></p></article>)}</div><a className="text-link" href="/official/">← トップへ戻る</a></main>}
