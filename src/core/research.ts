// Real open-source GitHub projects showcased in the research room.
// These are actual, well-known repositories relevant to the coursework.

export interface ResearchProject {
  id: string;
  name: string;
  repo: string; // github url
  stars: string;
  lang: string;
  license: string;
  what: string; // plain-Arabic: what it is
  why: string; // plain-Arabic: why it matters to our building
  use: string; // plain-Arabic: how our platform uses its ideas
  videoId?: string; // youtube embed id explaining it
  tag: 'bacnet' | '3d' | 'iot' | 'energy' | 'twin';
}

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'bacnet-stack',
    name: 'BACnet Protocol Stack',
    repo: 'https://github.com/bacnet-stack/bacnet-stack',
    stars: '614',
    lang: 'C',
    license: 'GPL with exception',
    what: 'أشهر مكتبة مفتوحة المصدر لبروتوكول BACnet في العالم: تكتب بها برامج تجعل أي جهاز يتحدث لغة BACnet الحقيقية.',
    why: 'هي المرجع الذي بنيت عليه شركات كبرى أنظمة المباني. دراسة كودها تفهمك البروتوكول من الداخل: كيف تُبنى رسالة Who-Is بايتاً بايتاً.',
    use: 'منصة أفق تنمذج خدماتها (ReadProperty, WriteProperty, COV) بنفس سلوك هذه المكتبة — ما تراه في سجل الحركة يطابق ما تنتجه برمجياً.',
    videoId: 'anVt0C7xqvY',
    tag: 'bacnet',
  },
  {
    id: 'node-bacnet',
    name: 'node-bacnet (@bacnet-js)',
    repo: 'https://github.com/bacnet-js/client',
    stars: '21',
    lang: 'TypeScript',
    license: 'MIT',
    what: 'مكتبة BACnet مكتوبة بلغة الويب TypeScript — تعمل في خوادم Node.js وتتيح بناء عملاء وخوادم BACnet بالجافاسكربت.',
    why: 'تثبت أن BACnet ليس حكراً على الأنظمة الصناعية القديمة: يمكن لأي مطور ويب بناء نظام إدارة مبنى بأدواته المألوفة.',
    use: 'اختيارنا لنا ندمج لغة BACnet في منصة ويب مباشرة. ترقية مستقبلية: ربط المنصة بشبكة BACnet فعلية عبر هذه المكتبة على خادم.',
    tag: 'bacnet',
  },
  {
    id: 'three-js',
    name: 'three.js',
    repo: 'https://github.com/mrdoob/three.js',
    stars: '116k',
    lang: 'JavaScript',
    license: 'MIT',
    what: 'أقوى مكتبة رسومات ثلاثية الأبعاد في الويب: بها بُنيت ملايين التجارب البصرية من الألعاب إلى جولات المتاحف.',
    why: 'المجسم الذي تدور به المبنى في هذه المنصة مبني بها: كل طابق وغرفة وجهاز مضيء هي أشكال هندسية تُرسم بها في بطاقة الرسوميات.',
    use: 'استلمنا منه أنماط الأداء: مشاركة الخامات (Materials) بين الأجهزة لخفض العبء على المعالج — سر المجسم السلس حتى على الهواتف.',
    videoId: 'lFdaJPl249g',
    tag: '3d',
  },
  {
    id: 'hvac-twin',
    name: 'HVAC Digital Twin (Microsoft Foundry sample)',
    repo: 'https://github.com/leestott/DigitalTwin',
    stars: 'نموذج تعليمي',
    lang: 'JavaScript',
    license: 'MIT',
    what: 'نموذج تعليمي من مايكروسوفت: توأم رقمي لمبنى من 3 طوابق بأنظمة تكييف كاملة (وحدات معالجة هواء، مراوح VAV، مراجل وتبريد) مع حقن أعطال.',
    why: 'أفضل مثال مفتوح نراه على توأم رقمي مبني بنفس فلسفة مشروعنا: حالة المبنى مصدر واحد للحقيقة، ومحاكي فيزيائي يحركه.',
    use: 'بنينا على نمطه: محرك محاكاة واحد يغذي كل الواجهات، ومصفوفة حقن أعطال لاختبار استجابة النظام — كما في طاولة الطوارئ لدينا.',
    tag: 'twin',
  },
  {
    id: 'bacnet-sim',
    name: 'Open BACnet/IP Simulator',
    repo: 'https://github.com/quentinnippert/bacnet-simulator',
    stars: 'مختبر اختبار',
    lang: 'Python',
    license: 'مفتوح',
    what: 'محاكي BACnet/IP مفتوح المصدر: يشغل 7 أجهزة تكييف افتراضية بـ44 نقطة قياس، ويُختبر عبره اكتشاف الأجهزة والقراءة والكتابة والأولويات وCOV.',
    why: 'يوضح فلسفة الاختبار الصحيح: قبل وصل نظام لمبنى حقيقي، يُختبر على محاكي. هذا معيار هندسي في شركات التكامل.',
    use: 'منهجية الاختبار لدينا مستمدة منه: نتحقق من سلوك أولويات الكتابة وإشعارات COV في منصتنا بنفس القائمة التي يفحص بها المحترفون.',
    tag: 'bacnet',
  },
  {
    id: 'home-assistant',
    name: 'Home Assistant',
    repo: 'https://github.com/home-assistant/core',
    stars: '80k+',
    lang: 'Python',
    license: 'Apache-2.0',
    what: 'أشهر منصة منزل ذكي مفتوحة المصدر في العالم: تربط آلاف أنواع الأجهزة من شركات مختلفة في واجهة واحدة.',
    why: 'قدرتها على توحيد بروتوكولات متنافسة هي بالضبط ما تفعله أنظمة BMS في المباني الكبرى — لكن في نطاق منزلي.',
    use: 'منها أخذنا تجربة المستخدم: بطاقات تحكم نظيفة لكل غرفة، وحالات فورية تظهر بلا تحديث يدوي — نفس شعور سهولة الاستخدام.',
    videoId: 'frjrK3LezF0',
    tag: 'iot',
  },
];

export const RESEARCH_TAGS: { id: ResearchProject['tag'] | 'all'; label: string }[] = [
  { id: 'all', label: 'كل المشاريع' },
  { id: 'bacnet', label: 'بروتوكول BACnet' },
  { id: '3d', label: 'رسومات ثلاثية الأبعاد' },
  { id: 'iot', label: 'منصات إنترنت الأشياء' },
  { id: 'twin', label: 'التوأم الرقمي' },
];
