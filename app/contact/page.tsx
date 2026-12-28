import { pageMetadata, siteName } from '../seo';
export const metadata = pageMetadata('/contact/', 'お問い合わせ | ' + siteName, '川上泰正への研究・開発、協業やご相談に関するお問い合わせはこちら。');
import site from '../../content/site.json';
export default function Contact(){return <main className="inner-page"><a className="brand" href="/official/"><span>T</span> Taisei / PORTFOLIO</a><p className="section-kicker">CONTACT</p><h1>{site.contactPageTitle}</h1><p className="lead">{site.contactDescription}</p><a href={`mailto:${site.email}`} className="contact-mail">{site.email} ↗</a><p><a className="text-link" href="/official/">← トップへ戻る</a></p></main>}
