import { BarChart3, ReceiptText, TrendingUp, Globe2, Bot, GraduationCap } from 'lucide-react';
export const articles = [
 { id: 'ifrs-17', title: 'دليل شامل لتطبيق معيار IFRS 17', category: 'معايير محاسبية', tone: 'blue', icon: BarChart3, description: 'كل ما تحتاج معرفته عن معيار عقود التأمين، من المفاهيم الأساسية إلى التطبيق العملي.', author: 'أحمد العتيبي', initials: 'أ ع', minutes: 8 },
 { id: 'vat', title: 'المعالجة المحاسبية لضريبة القيمة المضافة', category: 'الضرائب', tone: 'green', icon: ReceiptText, description: 'دليل عملي للمعالجة المحاسبية الصحيحة للضريبة والامتثال للإقرارات الضريبية.', author: 'سارة القحطاني', initials: 'س ق', minutes: 6 },
 { id: 'kpis', title: 'مؤشرات الأداء المالي الرئيسية KPIs', category: 'تحليل مالي', tone: 'warm', icon: TrendingUp, description: 'كيف تقرأ الأرقام بذكاء؟ أهم المؤشرات المالية لتقييم أداء الشركات واتخاذ القرارات.', author: 'محمد الدوسري', initials: 'م د', minutes: 7 },
 { id: 'ifrs-transition', title: 'التحول من المعايير المحلية إلى IFRS', category: 'معايير محاسبية', tone: 'blue', icon: Globe2, description: 'منهجية عملية للانتقال إلى المعايير الدولية للتقارير المالية، خطوة بخطوة.', author: 'أحمد العتيبي', initials: 'أ ع', minutes: 9 },
 { id: 'accounting-ai', title: 'الذكاء الاصطناعي في المحاسبة والمراجعة', category: 'تكنولوجيا', tone: 'green', icon: Bot, description: 'نظرة على مستقبل المهنة وكيف تعزز التقنيات الحديثة دقة وكفاءة العمل المحاسبي.', author: 'نورة الحربي', initials: 'ن ح', minutes: 5 },
 { id: 'career', title: 'المسار المهني للمحاسب: من المبتدئ للخبير', category: 'تطوير مهني', tone: 'warm', icon: GraduationCap, description: 'خارطة طريق لتطوير مهاراتك، واختيار الشهادات المهنية، وبناء مستقبل مهني واعد.', author: 'خالد الزهراني', initials: 'خ ز', minutes: 6 },
];
export type Article = typeof articles[number];
export const categories = ['الكل', 'معايير محاسبية', 'الضرائب', 'تحليل مالي', 'تكنولوجيا', 'تطوير مهني'];
export const jobs = [
 { id: 1, title: 'محاسب مالي أول', company: 'شركة الابتكار المالي الدولية', location: 'الرياض', role: 'محاسب', employmentType: 'دوام كامل', experience: '5–7 سنوات', tags: ['IFRS', 'SAP', 'التحليل المالي'], details: 'إعداد القوائم المالية والتقارير الدورية، وتحليل الأداء المالي ومتابعة العمليات المحاسبية وفق المعايير الدولية.' },
 { id: 2, title: 'مدير محاسبة', company: 'مجموعة التطوير التجاري', location: 'جدة', role: 'مدير محاسبة', employmentType: 'دوام كامل', experience: '8–10 سنوات', tags: ['CPA / CMA', 'Oracle', 'قيادة الفرق'], details: 'قيادة فريق المحاسبة والإشراف على الإقفال المالي وتطوير الإجراءات، مع خبرة في التخطيط الاستراتيجي.' },
 { id: 3, title: 'محاسب ضرائب', company: 'مكتب الاستشارات الضريبية المتقدمة', location: 'الدمام', role: 'مستشار ضريبي', employmentType: 'دوام كامل', experience: '3–5 سنوات', tags: ['ضريبة القيمة المضافة', 'الزكاة', 'الاستشارات'], details: 'إعداد الإقرارات الضريبية ومراجعة الامتثال وتقديم الاستشارات المتعلقة بالزكاة وضريبة الدخل والقيمة المضافة.' },
 { id: 4, title: 'محلل مالي', company: 'البنك الوطني للاستثمار', location: 'الرياض', role: 'محلل مالي', employmentType: 'دوام كامل', experience: '2–4 سنوات', tags: ['CFA', 'Excel', 'تحليل البيانات'], details: 'تحليل البيانات المالية وإعداد التقارير ونماذج التوقعات المالية لدعم قرارات الإدارة والاستثمار.' },
 { id: 5, title: 'مدقق داخلي', company: 'شركة الأفق للمراجعة والخدمات المهنية', location: 'الرياض', role: 'مدقق', employmentType: 'دوام كامل', experience: '3–5 سنوات', tags: ['المراجعة الداخلية', 'SOX', 'إدارة المخاطر'], details: 'تقييم الضوابط الداخلية وتنفيذ خطط المراجعة وكتابة تقارير الملاحظات ومتابعة تنفيذ التوصيات.' },
 { id: 6, title: 'محاسب تكاليف', company: 'مصنع الرواد للصناعات الغذائية', location: 'الدمام', role: 'محاسب', employmentType: 'دوام كامل', experience: '4–6 سنوات', tags: ['تحليل التكاليف', 'الجرد', 'Tally'], details: 'حساب تكاليف الإنتاج وتحليل الانحرافات ومراجعة الجرد الدوري ودعم قرارات التسعير.' },
 { id: 7, title: 'أخصائي تسويات بنكية', company: 'شركة نماء المالية', location: 'جدة', role: 'أخصائي مالي', employmentType: 'دوام جزئي', experience: '1–3 سنوات', tags: ['التسويات البنكية', 'Excel', 'التحصيل'], details: 'مطابقة الحسابات البنكية يوميًا ومتابعة التحصيل وإعداد كشف التسويات الشهرية.' },
 { id: 8, title: 'محلل مالي أول', company: 'منصة نُمو الرقمية', location: 'الرياض', role: 'محلل مالي', employmentType: 'عن بُعد', experience: '4–6 سنوات', tags: ['النمذجة المالية', 'Power BI', 'التخطيط'], details: 'بناء النماذج المالية وتحليل النتائج وإعداد تقارير الأداء لمجلس الإدارة، مع عمل مرن عن بُعد.' },
 { id: 9, title: 'متدرب محاسبة', company: 'مجموعة الحزم القابضة', location: 'جدة', role: 'متدرب', employmentType: 'تدريب تعاوني', experience: 'أقل من سنة', tags: ['القيود اليومية', 'الأرشفة', 'Excel'], details: 'مساعدة فريق المحاسبة في تسجيل القيود وأرشفة المستندات ومطابقة الحسابات خلال فترة التدريب.' },
];
export type Job = typeof jobs[number];
export const ALL_FILTERS = 'الكل';
export type JobFilters = { location: string; role: string; type: string };
export const defaultJobFilters: JobFilters = { location: ALL_FILTERS, role: ALL_FILTERS, type: ALL_FILTERS };
const uniqueValues = (values: string[]) => [ALL_FILTERS, ...Array.from(new Set(values))];
export const jobLocations = uniqueValues(jobs.map(j => j.location));
export const jobRoles = uniqueValues(jobs.map(j => j.role));
export const jobTypes = uniqueValues(jobs.map(j => j.employmentType));
export function filterJobs(filters: JobFilters) {
 return jobs.filter(j => (filters.location === ALL_FILTERS || j.location === filters.location) && (filters.role === ALL_FILTERS || j.role === filters.role) && (filters.type === ALL_FILTERS || j.employmentType === filters.type));
}
export function pageHead(title: string, description: string) {
 return { meta: [{ title: `${title} | محاسبون` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | محاسبون` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
