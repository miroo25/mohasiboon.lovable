import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { BriefcaseBusiness, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageBand } from '@/components/portal';
import { pageHead } from '@/lib/portal-data';
import { useCareerPosts } from '@/lib/site-queries';

export const Route = createFileRoute('/careers')({
  head: () => pageHead('التوظيف وأخبار الشركات', 'أحدث إعلانات التوظيف وأخبار الشركات في قطاع المحاسبة والمالية.'),
  component: Careers,
});

const tabs = [{ id: 'all', label: 'الكل' }, { id: 'job', label: 'إعلانات التوظيف' }, { id: 'news', label: 'أخبار الشركات' }] as const;

function Careers() {
  const posts = useCareerPosts();
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('all');
  const shown = posts.filter(p => tab === 'all' || p.kind === tab);
  return <>
    <PageBand title="التوظيف وأخبار الشركات" subtitle="إعلانات توظيف وأخبار من الشركات، تُحدَّث باستمرار."/>
    <section className="section page-container">
      <div className="mb-6 flex flex-wrap gap-1">{tabs.map(t => <Button key={t.id} size="sm" variant={tab === t.id ? 'default' : 'ghost'} onClick={() => setTab(t.id)}>{t.label}</Button>)}</div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(p => <article key={p.id} className="article-card">
          {p.image && <Link to="/articles/$slug" params={{ slug: `wp-${p.slug}` }} className="article-art block"><img src={p.image} alt="" className="absolute inset-0 size-full object-cover" loading="lazy"/></Link>}
          <div className="p-5">
            <span className="category-label mb-3 inline-flex items-center gap-1" data-tone={p.kind === 'job' ? 'green' : 'blue'}>{p.kind === 'job' ? <BriefcaseBusiness size={12}/> : <Newspaper size={12}/>}{p.kind === 'job' ? 'إعلان توظيف' : 'خبر شركة'}</span>
            <Link to="/articles/$slug" params={{ slug: `wp-${p.slug}` }}><h3 className="article-title">{p.title}</h3></Link>
            <p className="mt-2 text-[12px] leading-6 text-muted-foreground">{p.excerpt}</p>
            <p className="mt-4 border-t pt-3 text-xs text-muted-foreground">{new Date(p.date).toLocaleDateString('ar-SA')}</p>
          </div>
        </article>)}
      </div>
      {shown.length === 0 && <div className="py-20 text-center"><Newspaper size={36} className="mx-auto mb-4 text-muted-foreground"/><h3 className="mb-2 text-xl font-semibold">لا توجد منشورات بعد</h3><p className="text-sm text-muted-foreground">ستظهر هنا إعلانات التوظيف وأخبار الشركات فور نشرها.</p></div>}
    </section>
  </>;
}
