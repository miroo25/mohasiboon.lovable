import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { fallback, zodValidator } from '@tanstack/zod-adapter';
import { z } from 'zod';
import { AlertTriangle, CheckCircle2, Lightbulb, Loader2, Sparkles, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageBand } from '@/components/portal';
import { jobs, pageHead } from '@/lib/portal-data';
import { analyzeCvMatch, type CvMatchResult } from '@/lib/cv-match.functions';

export const Route = createFileRoute('/cv-match')({
  validateSearch: zodValidator(z.object({ job: fallback(z.string(), '').default('') })),
  head: () => pageHead('تحليل ملاءمة السيرة الذاتية', 'ألصق سيرتك الذاتية واختر وظيفة ليحلل الذكاء الاصطناعي مدى ملاءمتك ويقترح تحسينات مخصصة لطلب التقديم.'),
  component: CvMatch,
});

function CvMatch() {
  const { job } = Route.useSearch();
  const [jobId, setJobId] = useState(job || String(jobs[0]?.id ?? 1));
  const [cv, setCv] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<CvMatchResult | null>(null);
  const analyze = useServerFn(analyzeCvMatch);
  const selected = jobs.find(j => String(j.id) === jobId);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (cv.trim().length < 80) { setError('أدخل سيرتك الذاتية كاملة (80 حرفًا على الأقل).'); return; }
    setLoading(true); setError(''); setResult(null);
    try {
      const r = await analyze({ data: { cv, jobId } });
      if (r.ok) setResult(r.result); else setError(r.error);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذّر إجراء التحليل.');
    } finally { setLoading(false); }
  }

  const tone = result ? (result.score >= 75 ? 'green' : result.score >= 50 ? 'amber' : 'red') : 'green';
  return (
    <>
      <PageBand title="هل أنت مناسب لهذه الوظيفة؟" subtitle="ألصق سيرتك الذاتية واختر وظيفة، وسيحلل الذكاء الاصطناعي مدى ملاءمتك ويقترح تحسينات مخصصة لطلبك."/>
      <section className="section page-container grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <form onSubmit={submit} className="detail-block space-y-4">
          <label htmlFor="cv-job" className="filter-field"><span>الوظيفة</span>
            <select id="cv-job" value={jobId} onChange={e => setJobId(e.target.value)}>
              {jobs.map(j => <option key={j.id} value={String(j.id)}>{j.title} — {j.company}</option>)}
            </select>
          </label>
          {selected && <p className="text-xs text-muted-foreground">{selected.location} · {selected.employmentType} · {selected.experience} خبرة · <Link className="text-primary" to="/jobs/$jobId" params={{ jobId }}>تفاصيل الوظيفة</Link></p>}
          <label htmlFor="cv-text" className="block space-y-2"><span className="text-sm font-medium">سيرتك الذاتية</span>
            <textarea id="cv-text" value={cv} onChange={e => setCv(e.target.value)} maxLength={12000} rows={14}
              placeholder="ألصق نص سيرتك الذاتية هنا: الخبرات، المؤهلات، الشهادات المهنية، المهارات والأنظمة..."
              className="w-full rounded-md border bg-background p-3 text-sm leading-7 outline-none focus:ring-2 focus:ring-ring"/>
          </label>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] text-muted-foreground">{cv.length} / 12000 · لا نحفظ سيرتك الذاتية</span>
            <Button type="submit" disabled={loading}>{loading ? <><Loader2 className="animate-spin"/>جارٍ التحليل...</> : <><Sparkles/>حلّل الملاءمة</>}</Button>
          </div>
          {error && <p role="alert" className="flex items-center gap-2 text-sm text-destructive"><AlertTriangle size={16}/>{error}</p>}
        </form>

        <div aria-live="polite">
          {!result && !loading && <div className="detail-block py-16 text-center text-sm text-muted-foreground"><Sparkles className="mx-auto mb-3 text-primary" size={32}/>ستظهر نتيجة التحليل هنا.</div>}
          {loading && <div className="detail-block py-16 text-center text-sm text-muted-foreground"><Loader2 className="mx-auto mb-3 animate-spin text-primary" size={32}/>نقارن سيرتك بمتطلبات الوظيفة...</div>}
          {result && (
            <div className="space-y-4">
              <div className="detail-block flex items-center gap-5">
                <div className="flex size-20 shrink-0 items-center justify-center rounded-full border-4 border-primary text-2xl font-semibold">{result.score}%</div>
                <div><span className="category-label" data-tone={tone}>درجة الملاءمة</span><p className="mt-2 text-sm leading-7">{result.verdict}</p></div>
              </div>
              <ResultList title="نقاط القوة" icon={<CheckCircle2 size={16} className="text-primary"/>} items={result.strengths}/>
              <ResultList title="الفجوات" icon={<TriangleAlert size={16} className="text-muted-foreground"/>} items={result.gaps}/>
              <div className="detail-block"><h2 className="mb-3 font-semibold">تحسينات مقترحة لطلبك</h2>
                <ol className="space-y-3">{result.improvements.map((i, n) => <li key={n} className="flex gap-3"><Lightbulb size={16} className="mt-1 shrink-0 text-primary"/><div><strong className="text-sm">{i.title}</strong><p className="text-sm leading-7 text-muted-foreground">{i.detail}</p></div></li>)}</ol>
              </div>
              <div className="detail-block"><h2 className="mb-2 font-semibold">افتتاحية مقترحة لخطاب التقديم</h2><p className="text-sm leading-7">{result.coverLetterOpening}</p></div>
              <p className="text-[11px] text-muted-foreground">تحليل آلي إرشادي قد يحتوي أخطاء؛ راجعه قبل التقديم.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function ResultList({ title, icon, items }: { title: string; icon: React.ReactNode; items: string[] }) {
  return <div className="detail-block"><h2 className="mb-3 font-semibold">{title}</h2><ul className="space-y-2">{items.map(s => <li key={s} className="flex gap-2 text-sm leading-7">{icon}<span>{s}</span></li>)}</ul></div>;
}
