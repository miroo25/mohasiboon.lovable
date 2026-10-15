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
 { id: 1, title: 'محاسب مالي أول', company: 'شركة الابتكار المالي الدولية', location: 'الرياض', experience: '5–7 سنوات', tags: ['IFRS', 'SAP', 'التحليل المالي'], details: 'إعداد القوائم المالية والتقارير الدورية، وتحليل الأداء المالي ومتابعة العمليات المحاسبية وفق المعايير الدولية.' },
 { id: 2, title: 'مدير محاسبة', company: 'مجموعة التطوير التجاري', location: 'جدة', experience: '8–10 سنوات', tags: ['CPA / CMA', 'Oracle', 'قيادة الفرق'], details: 'قيادة فريق المحاسبة والإشراف على الإقفال المالي وتطوير الإجراءات، مع خبرة في التخطيط الاستراتيجي.' },
 { id: 3, title: 'محاسب ضرائب', company: 'مكتب الاستشارات الضريبية المتقدمة', location: 'الدمام', experience: '3–5 سنوات', tags: ['ضريبة القيمة المضافة', 'الزكاة', 'الاستشارات'], details: 'إعداد الإقرارات الضريبية ومراجعة الامتثال وتقديم الاستشارات المتعلقة بالزكاة وضريبة الدخل والقيمة المضافة.' },
 { id: 4, title: 'محلل مالي', company: 'البنك الوطني للاستثمار', location: 'الرياض', experience: '2–4 سنوات', tags: ['CFA', 'Excel', 'تحليل البيانات'], details: 'تحليل البيانات المالية وإعداد التقارير ونماذج التوقعات المالية لدعم قرارات الإدارة والاستثمار.' },
];
export type Job = typeof jobs[number];
export function pageHead(title: string, description: string) {
 return { meta: [{ title: `${title} | محاسبون` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | محاسبون` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
