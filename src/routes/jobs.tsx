import { createFileRoute } from '@tanstack/react-router';
import { JobBrowser, PageBand } from '@/components/portal';
import { pageHead } from '@/lib/portal-data';
export const Route = createFileRoute('/jobs')({ head: () => pageHead('الفرص الوظيفية', 'اكتشف فرص العمل في المحاسبة والمالية في الرياض وجدة والدمام.'), component: Jobs });
function Jobs() { return <><PageBand title="فرص تليق بطموحك" subtitle="خطوتك التالية في عالم المحاسبة والمالية تبدأ هنا."/><section className="section page-container"><JobBrowser/><p className="mt-5 text-xs text-muted-foreground">هذه الوظائف محتوى تجريبي وليست إعلانات توظيف موثقة.</p></section></>; }