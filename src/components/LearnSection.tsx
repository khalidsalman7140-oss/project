import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Network,
  PlayCircle,
  Radio,
  Zap,
} from 'lucide-react';

interface VideoItem {
  title: string;
  desc: string;
  url: string;
  conceptId: string;
}

const VIDEOS: VideoItem[] = [
  {
    title: 'ما هو إنترنت الأشياء (IoT)؟ — أكاديمية حسوب',
    desc: 'مقدمة عربية مبسطة: ما هو إنترنت الأشياء، وكيف تعمل أجهزته، وأين نلتقي بها في حياتنا اليومية.',
    url: 'https://www.youtube.com/embed/lFdaJPl249g',
    conceptId: 'iot',
  },
  {
    title: 'كيف تعمل أنظمة إدارة المباني BMS مع BACnet و Modbus',
    desc: 'شرح بصري لرحلة البيانات من المستشعر إلى المتحكم إلى نظام الإدارة، ولماذا نحتاج بروتوكولات موحدة.',
    url: 'https://www.youtube.com/embed/frjrK3LezF0',
    conceptId: 'bms',
  },
  {
    title: 'BACnet Explained — أجهزة BMS تتحدث بروتوكول BACnet',
    desc: 'شرح تفصيلي لكائنات BACnet وخصائصها وأولويات الكتابة وBACnet/IP وMS/TP بلغة بصرية مبسطة.',
    url: 'https://www.youtube.com/embed/anVt0C7xqvY',
    conceptId: 'bacnet',
  },
];

interface Concept {
  id: string;
  order: number;
  title: string;
  titleEn: string;
  icon: typeof Zap;
  definition: string;
  how: string;
  why: string;
  problem: string;
  components: string[];
  example: string;
  experiment: string;
  prev?: string;
  next?: string;
}

const CONCEPTS: Concept[] = [
  {
    id: 'iot',
    order: 1,
    title: 'إنترنت الأشياء',
    titleEn: 'Internet of Things (IoT)',
    icon: Radio,
    definition:
      'إنترنت الأشياء هو امتداد للإنترنت يربط الأشياء المادية (مستشعرات، أجهزة، آلات) بالشبكة، فتتمكن من إرسال بياناتها واستقبال أوامر دون تدخل بشري مباشر.',
    how: 'يتكون أي نظام IoT من أربع طبقات: طبقة الإدراك (مستشعرات تقيس العالم الحقيقي)، طبقة الشبكة (تنقل البيانات)، طبقة المعالجة (خوادم تحلل وتتخذ القرار)، وطبقة التطبيق (واجهات تتفاعل مع الإنسان).',
    why: 'لأن القرارات الجيدة تحتاج بيانات حية ومستمرة. بدون IoT نبقى نعتمد على القياس اليدوي والتجربة الشخصية، فلا نكتشف المشكلة إلا بعد وقوعها.',
    problem:
      'الانفصال بين العالم المادي وأنظمة المعلومات: المبنى التقليدي "صامت" — لا يخبرنا بحرارته أو استهلاكه أو أعطاله إلا بعد فوات الأوان.',
    components: ['مستشعرات (Sensors)', 'متحكمات مدمجة (MCU)', 'شبكات اتصال', 'منصات سحابية أو محلية', 'واجهات مراقبة وتحكم'],
    example: 'مكيف في مكتب يقرأ الحرارة كل ثانية، ويخفض سرعته عندما تهبط درجة الحرارة عن المطلوب — دون أن يلمسه أحد.',
    experiment:
      'في المبنى الحي أعلاه: راقب أي مستشعر حرارة وسترى قيمته تتغير حياً كل ثانيتين، وهذه هي نبضة إنترنت الأشياء.',
    next: 'sensors',
  },
  {
    id: 'sensors',
    order: 2,
    title: 'المستشعرات والمشغلات',
    titleEn: 'Sensors & Actuators',
    icon: Zap,
    definition:
      'المستشعر عضو الإحساس في النظام: يحول كمية فيزيائية (حرارة، رطوبة، حركة) إلى إشارة رقمية. المشغل عضو التنفيذ: يحول الأمر الرقمي إلى فعل مادي (إضاءة، تدفق هواء، تشغيل محرك).',
    how: 'المستشعر يمر بثلاث مراحل: الاستشعار (عنصر حساس مثل الثرمستور)، التكييف (تحويل الإشارة لمستوى مقروء)، والتحويل التناظري-رقمي (ADC). المشغل بالعكس: يستقبل أمراً رقمياً فيحرك مرحّلاً كهربائياً أو محركاً.',
    why: 'بدون مستشعرات يبقى النظام أعمى، وبدون مشغلات يبقى شللاً — يعرف المشكلة ولا يستطيع حلها.',
    problem: 'الحاجة إلى ترجمة العالم الفيزيائي المستمر إلى قيم رقمية يمكن للحواسيب معالجتها، والعكس عند التنفيذ.',
    components: [
      'مستشعرات درجة الحرارة والرطوبة',
      'مستشعرات CO₂ والحركة والدخان',
      'صمامات ومحركات (Dampers & Valves)',
      'مرحّلات التشغيل (Relays)',
    ],
    example: 'كاشف الدخان في مركز البيانات: لحظة اكتشافه دخاناً يتحول من "قارئ صامت" إلى "منبه طوارئ" يطلق إنذاراً في النظام كله.',
    experiment: 'في قائمة أجهزة المبنى: جرّب تشغيل وإطفاء أي إضاءة ولاحظ أن أمراً رقمياً صغيراً يتحول إلى ضوء حقيقي في المجسم.',
    prev: 'iot',
    next: 'networks',
  },
  {
    id: 'networks',
    order: 3,
    title: 'شبكات الاتصال والبوابات',
    titleEn: 'Networks & Gateways',
    icon: Network,
    definition:
      'الشبكة هي الجهاز العصبي الذي تنقل عبره البيانات من آلاف الأجهزة إلى نقطة القرار. البوابة (Gateway) هي المترجم الذي يجعل بروتوكولات مختلفة تتحدث لغة واحدة.',
    how: 'تتدرج الشبكات من طبقة الأجهزة (MS/TP على RS-485 سلكية منخفضة التكلفة) عبر البوابة إلى طبقة المبنى (BACnet/IP عبر Ethernet)، ثم إلى الشبكة العليا. لكل طبقة بروتوكول مناسب لسرعتها وتكلفتها.',
    why: 'مئات الأجهزة لا يمكن أن تتصل كلها بالسحابة مباشرة: التكلفة والبطارية والأمان تفرض التدرج. البوابة تجمع الحمل وتوحّد اللغة.',
    problem: 'تعدد البروتوكولات: مجسّسات تتحدث MS/TP، وعدادات تتحدث Modbus، وأنظمة تتحدث SNMP — من سيجمع حديثهم؟',
    components: ['أزواج مجدولة RS-485 / MS/TP', 'مبدّلات Ethernet', 'بوابات بروتوكول (Protocol Gateways)', 'راوترات BACnet / BBMD'],
    example: 'بوابة في مبنى أفق تجمع قراءات 24 جهازاً MS/TP وتنشرها على BACnet/IP — جهاز واحد يتحدث، والنظام كله يسمعه.',
    experiment:
      'افتح "حركة BACnet الحية" في غرفة العمليات ولاحظ الرسائل ↑↓ وهي تعبر من الأجهزة إلى BMS عبر المنفذ 47808.',
    prev: 'sensors',
    next: 'data',
  },
  {
    id: 'data',
    order: 4,
    title: 'البيانات وقواعد البيانات',
    titleEn: 'Data & Databases',
    icon: Database,
    definition:
      'قاعدة بيانات النظام ذاكرة المبنى: تخزّن القراءات الزمنية (Time Series)، والأحداث، وسجلات الأعطال — لتحويلها لاحقاً إلى قرارات ورسوم بيانية.',
    how: 'كل قراءة تحمل طابعاً زمنياً وعنوان المصدر، فتُخزن في سلاسل زمنية. محرك التحليل يرسم الاتجاهات (مثل منحنى الحرارة في بطاقة كل جهاز)، ويكشف الشذوذ (حرارة ترتفع بلا حمل = عطل قادم).',
    why: 'المستشعر ينسى، والشاشة تظهر اللحظة الحالية فقط. القاعدة تحفظ التاريخ الذي يجعل المقارنة والتشخيص والتحسين ممكنين.',
    problem: 'البيانات الخام بلا سياق ضجيج: "23.5" لا تعني شيئاً بلا "غرفة أي؟ ساعة كم؟ نسبةً لأي معيار؟".',
    components: ['سلاسل زمنية (Time Series)', 'سجل أحداث (Event Log)', 'بيانات وصفية للأجهزة (Metadata)', 'مؤشرات KPI'],
    example: 'منحنى الطاقة في المبنى يكشف أن مركز البيانات يستهلك 25% من الحمل الكلي — معلومة تستحيل بدون تخزين تاريخي.',
    experiment: 'افتح تفاصيل أي جهاز في غرفة العمليات: الرسم البياني تحت القراءة يُبنى من قيم مخزنة لحظة بلحظة.',
    prev: 'networks',
    next: 'bms',
  },
  {
    id: 'bms',
    order: 5,
    title: 'أنظمة إدارة المباني',
    titleEn: 'Building Management System (BMS)',
    icon: Layers,
    definition:
      'نظام إدارة المبنى هو الدماغ المشرف: منصة مركزية تجمع بيانات كل الأنظمة (تكييف، إضاءة، إنذار، طاقة) عبر البروتوكولات، وتشغّل منطق التحكم الآلي، وتوفر واجهة موحدة للمشغلين.',
    how: 'يعمل BMS بحلقة مغلقة مستمرة: يجمع القراءات (اقرأ)، يقارنها بالقيم المطلوبة (قارن)، يصدر الأوامر للمشغلات (نفّذ)، ويسجل النتائج (تعلّم). في مبنى أفق ترى هذه الحلقة في "حركة BACnet الحية": قراءة، مقارنة، كتابة، تأكيد.',
    why: 'قبل BMS كان كل نظام يعمل في جزيرة معزولة. التكامل يوفر الطاقة والجهد ويكشف الأعطال قبل الكارثة.',
    problem: 'الأنظمة المنفصلة: التكييف لا يعرف أن القاعة ممتلئة، والإضاءة تضيء ممراً خالياً — هدر متكرر لا يراه أحد.',
    components: [
      'خادم BMS مركزي',
      'متحكمات DDC موزعة',
      'منطق الجدولة والتحكم (Schedules & Logic)',
      'أنظمة الإنذار والإدارة (Alarming)',
      'تقارير الأداء والطاقة',
    ],
    example: 'قاعدة تشغيل بسيطة: "الإضاءة تتبع الحركة" — في المبنى الحي تشاهد مستشعر الحركة يصدر، فيرسل BMS أمر إطفاء للإضاءة تلقائياً.',
    experiment:
      'جرّب "طاولة طوارئ الحريق" في غرفة العمليات: محاكاة دخان في مركز البيانات سترى BMS يتصرف فوراً — إنذار، إضاءة إخلاء، سجل أحداث.',
    prev: 'data',
    next: 'bacnet',
  },
  {
    id: 'bacnet',
    order: 6,
    title: 'بروتوكول BACnet',
    titleEn: 'BACnet Protocol (ISO 16484-5)',
    icon: Cpu,
    definition:
      'BACnet (Building Automation and Control Networks) بروتوكول اتصال قياسي مكشوف (ASHRAE/ISO 16484-5) صُمم خصيصاً لأتمتة المباني، فيتيح لأجهزة من شركات مختلفة أن تكتشف بعضها وتبادل البيانات وتنفذ أوامر بعضها بلا قيود مغلقة.',
    how: 'يرتكز BACnet على نموذج الكائنات (Objects): كل جهاز يعرّف نفسه بمجموعة كائنات (Analog Input لقراءة، Binary Output للمشغل...) ولكل كائن خصائص (Properties) مثل Present_Value. يتواصل عبر خدمات (Services): Who-Is/I-Am للاكتشاف، ReadProperty لقراءة، WriteProperty للكتابة مع مصفوفة أولويات (Priority Array 1-16) تمنع تعارض الأوامر، وCOV Subscription للإشعار الفوري عند التغيّر. النقل عبر BACnet/IP (منفذ UDP 47808) أو MS/TP على RS-485.',
    why: 'قبل BACnet كان كل مصنع يقفل مبنى العميل في نظام مغلق. BACnet كسر هذا الاحتكار: استثمارك اليوم يعمل مع غد مهما تغيّر المورد.',
    problem: 'احتكار الموردين وتعدد اللغات: نظام تكييف لا يحاور نظام إنذار، وتوسيع المبنى يعني استبدال كل شيء.',
    components: [
      'أرقام تعريف الأجهزة (Device Instance)',
      'الكائنات: AI / AO / BI / BO / AV / BV',
      'الخصائص: Present_Value, Status_Flags, Description',
      'الخدمات: Who-Is, I-Am, ReadProperty, WriteProperty, COV',
      'مصفوفة الأولويات 1-16 (1 = حياة وأمان)',
      'طبقات النقل: BACnet/IP و MS/TP و BBMD',
    ],
    example:
      'عند بدء مبنى أفق، ترسل BMS رسالة Who-Is (broadcast) فترد كل الأجهزة I-Am بأرقامها — بعد ذلك اكتشف 24 جهازاً وبدأ الحوار.',
    experiment:
      'في غرفة العمليات كل رسالة تحمل اسم خدمتها الحقيقي: لاحظ WriteProperty عند تشغيل إضاءة، وCOV Notification عند تغير مستشعر، والأولوية priority:1 عند إنذار الحريق.',
    prev: 'bms',
  },
];

export default function LearnSection() {
  const [activeId, setActiveId] = useState('iot');
  const [openVideo, setOpenVideo] = useState<string | null>(null);
  const active = CONCEPTS.find((c) => c.id === activeId) ?? CONCEPTS[0];
  const conceptVideos = VIDEOS.filter((v) => v.conceptId === active.id);

  return (
    <section id="learn" className="py-16 lg:py-24 bg-ink-850/50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-emerald-soft text-sm font-medium mb-1" dir="ltr">INTERACTIVE SCIENCE PATH</p>
          <h2 className="section-title !text-2xl md:!text-3xl">المسار العلمي — من أول مستشعر إلى BACnet</h2>
          <p className="text-mist-dim mt-2 max-w-2xl mx-auto leading-relaxed">
            ستة محطات تبني فهمك طبقة فوق طبقة. كل محطة: تعريف علمي دقيق، آلية عمل، سبب الوجود، مثال
            واقعي، وتجربة عملية داخل مبنى أفق الحي.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {CONCEPTS.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm transition-all ${
                  activeId === c.id
                    ? 'border-emerald/60 bg-emerald/10 text-emerald-soft shadow-glow'
                    : 'border-ink-600/60 bg-ink-800/60 text-mist-dim hover:border-emerald/30 hover:text-mist'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{c.order}. {c.title}</span>
              </button>
            );
          })}
        </div>

        <div key={active.id} className="animate-fade-up grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 glass-panel p-6">
            <div className="flex items-center gap-3 mb-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/15 border border-emerald/30">
                <active.icon className="h-5 w-5 text-emerald-soft" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-mist">{active.title}</h3>
                <p className="text-xs text-mist-faint font-display" dir="ltr">{active.titleEn}</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-sm font-bold text-emerald-soft mb-1.5 flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" /> التعريف العلمي
                </p>
                <p className="text-sm text-mist-dim leading-loose">{active.definition}</p>
              </div>
              <div>
                <p className="text-sm font-bold text-sky2 mb-1.5 flex items-center gap-1.5">
                  <Cpu className="h-4 w-4" /> كيف يعمل؟
                </p>
                <p className="text-sm text-mist-dim leading-loose">{active.how}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-ink-600/50 bg-ink-900/50 p-4">
                  <p className="text-sm font-bold text-amber2 mb-1.5">لماذا نحتاجه؟</p>
                  <p className="text-xs text-mist-dim leading-relaxed">{active.why}</p>
                </div>
                <div className="rounded-xl border border-ink-600/50 bg-ink-900/50 p-4">
                  <p className="text-sm font-bold text-rose2 mb-1.5">المشكلة التي يعالجها</p>
                  <p className="text-xs text-mist-dim leading-relaxed">{active.problem}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-mist mb-2">المكونات الأساسية</p>
                <div className="flex flex-wrap gap-2">
                  {active.components.map((comp) => (
                    <span key={comp} className="chip bg-ink-700/70 border border-ink-600/60 text-mist-dim">
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-emerald/25 bg-emerald/5 p-4">
                <p className="text-sm font-bold text-emerald-soft mb-1.5">مثال واقعي من مبنى أفق</p>
                <p className="text-xs text-mist-dim leading-relaxed">{active.example}</p>
              </div>
              <div className="rounded-xl border border-sky2/25 bg-sky2/5 p-4">
                <p className="text-sm font-bold text-sky2 mb-1.5 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> جرّبه الآن في المنصة
                </p>
                <p className="text-xs text-mist-dim leading-relaxed">{active.experiment}</p>
              </div>

              <div className="flex items-center justify-between pt-2">
                {active.prev ? (
                  <button
                    className="btn-ghost text-sm"
                    onClick={() => setActiveId(CONCEPTS.find((c) => c.id === active.prev)!.id)}
                  >
                    <ArrowLeft className="h-4 w-4 rotate-180" />
                    السابق: {CONCEPTS.find((c) => c.id === active.prev)!.title}
                  </button>
                ) : (
                  <span />
                )}
                {active.next && (
                  <button
                    className="btn-primary text-sm"
                    onClick={() => setActiveId(CONCEPTS.find((c) => c.id === active.next)!.id)}
                  >
                    التالي: {CONCEPTS.find((c) => c.id === active.next)!.title}
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="glass-panel p-5">
              <p className="font-bold text-mist mb-1 flex items-center gap-2">
                <PlayCircle className="h-4 w-4 text-emerald-soft" />
                فيديوهات مرتبطة بالمفهوم
              </p>
              <p className="text-xs text-mist-faint mb-4">تعمل داخل المنصة دون مغادرتها</p>
              <div className="space-y-2">
                {(conceptVideos.length ? conceptVideos : VIDEOS).slice(0, 3).map((v) => (
                  <button
                    key={v.url}
                    onClick={() => setOpenVideo(openVideo === v.url ? null : v.url)}
                    className="w-full text-right rounded-xl border border-ink-600/60 bg-ink-900/50 p-3 transition-all hover:border-emerald/40 hover:-translate-y-0.5"
                  >
                    <p className="text-xs font-semibold text-mist">{v.title}</p>
                    <p className="text-[11px] text-mist-faint mt-1 leading-relaxed">{v.desc}</p>
                  </button>
                ))}
              </div>
              {openVideo && (
                <div className="mt-4 rounded-xl overflow-hidden border border-ink-600/60 animate-fade-up">
                  <iframe
                    src={openVideo}
                    title="فيديو تعليمي"
                    className="w-full aspect-video bg-ink-950"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              )}
            </div>

            <div className="glass-panel p-5">
              <p className="font-bold text-mist mb-2">خريطة الرحلة</p>
              <div className="space-y-2 text-xs">
                {CONCEPTS.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => setActiveId(c.id)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors ${
                      c.id === active.id ? 'bg-emerald/10 text-emerald-soft' : 'text-mist-dim hover:bg-ink-700/50'
                    }`}
                  >
                    <span className="stat-num text-mist-faint">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex-1 text-right">{c.title}</span>
                    {c.id === active.id && <CheckCircle2 className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
