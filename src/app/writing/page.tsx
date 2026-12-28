import type { Metadata } from 'next';
import { writing } from '@/content/site';
import { heading, page, prose, section, title } from '@/ui/shared.css';

export const metadata: Metadata = { title: writing.heading, description: writing.articles[0]?.text };

export default function Writing() {
  return (
    <div className={page}>
      <h1 className={title}>{writing.heading}</h1>
      {writing.articles.map((article) => (
        <article key={article.link.href} className={section}>
          <h2 className={heading}>{article.title}</h2>
          <p>{article.where}</p>
          <p className={prose}>{article.text} <a href={article.link.href}>{article.link.text}</a></p>
        </article>
      ))}
    </div>
  );
}
