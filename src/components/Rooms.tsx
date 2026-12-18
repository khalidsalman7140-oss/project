import { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Github,
  Play,
  Star,
  Target,
  Telescope,
  X,
  Youtube,
} from 'lucide-react';
import { RESEARCH_PROJECTS, RESEARCH_TAGS, type ResearchProject } from '@/core/research';

// ─────────────────────────────────────────────────────────────
// غرفة الأبحاث: مشاريع حقيقية مفتوحة المصدر من GitHub
// ─────────────────────────────────────────────────────────────

const TAG_STYLE: Record<ResearchProject['tag'], string> = {
  bacnet: 'bg-teal-glow/15 text-teal-glow border-teal-glow/30',
  '3d': 'bg-sky2/15 text-sky2 border-sky2/30',
  iot: 'bg-emerald/15 text-emerald-soft border-emerald/30',
  energy: 'bg-amber2/15 text-amber2 border-amber2/30',
  twin: 'bg-rose2/15 text-rose2 border-rose2/30',
};

export function ResearchRoom() {
  const [tag, setTag] = useState<string>('all');
  const [open, setOpen] = useState<ResearchProject | null>(null);

  const shown = tag === 'all' ? RESEARCH_PROJECTS : RESEARCH_PROJECTS.filter((p) => p.tag === tag);

  return (
    <section id="research" className="py-16 lg:py-24 relative bg-ink-850/40 border-t border-ink-600/40">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-emerald-soft text-sm font-medium mb-1 flex items-center justify-center gap-2" dir="ltr">
            <Github className="h-4 w-4" /> OPEN SOURCE RESEARCH ROOM
          </p>
          <h2 className="section-title !text-2xl md:!text-3xl flex items-center justify-center gap-2">
            <Telescope className="h-6 w-6 text-emerald-soft" />
            غرفة الأبحاث — مشاريع حقيقية من جيت هب
          </h2>
          <p className="text-mist-dim mt-2 max-w-2xl mx-auto leading-relaxed">
            هذه المشاريع ليست من خيالنا: كل بطاقة تمثل مستودعاً مفتوح المصدر حقيقياً يستخدمه المهندسون
            حول العالم. افتح أي مشروع لتفهم ماذا يفعل، ولماذا يهم مشروعنا، وتنقله إلى كودك بنفسك.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {RESEARCH_TAGS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTag(t.id)}
              className={`chip text-[11px] ${tag === t.id ? 'bg-emerald/20 text-emerald-soft border border-emerald/40' : 'bg-ink-700/70 text-mist-dim border border-ink-600/50 hover:text-mist'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {shown.map((p) => (
            <div key={p.id} className="glass-panel p-5 flex flex-col animate-fade-up">
              <div className="flex items-start justify-between gap-2 mb-3">
                <span className={`chip text-[10px] ${TAG_STYLE[p.tag]}`}>{p.lang}</span>
                <span className="text-[11px] text-mist-faint flex items-center gap-1" dir="ltr">
                  <Star className="h-3 w-3 text-amber2" /> {p.stars}
                </span>
              </div>
              <h3 className="font-bold text-mist text-sm mb-1.5" dir="ltr">{p.name}</h3>
              <p className="text-xs text-mist-dim leading-relaxed line-clamp-3 flex-1">{p.what}</p>
              <div className="flex gap-2 mt-4">
                <button onClick={() => setOpen(p)} className="btn-primary flex-1 !px-3 !py-2 text-xs">
                  <BookOpen className="h-3.5 w-3.5" />
                  اشرح لي هذا المشروع
                </button>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost !px-3 !py-2"
                  aria-label="فتح المستودع"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {open && (
          <div
            className="fixed inset-0 z-[100] bg-ink-950/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setOpen(null)}
          >
            <div
              className="glass-panel max-w-xl w-full max-h-[85vh] overflow-y-auto p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <p className="font-bold text-mist text-sm flex items-center gap-2" dir="ltr">
                  <Github className="h-4 w-4 text-emerald-soft" />
                  {open.name}
                </p>
                <button onClick={() => setOpen(null)} className="btn-ghost !p-2" aria-label="إغلاق">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-3">
                <div className="rounded-xl border border-ink-600/50 bg-ink-900/50 p-3.5">
                  <p className="text-xs font-bold text-sky2 mb-1.5">ما هو هذا المشروع؟</p>
                  <p className="text-xs text-mist-dim leading-loose">{open.what}</p>
                </div>
                <div className="rounded-xl border border-ink-600/50 bg-ink-900/50 p-3.5">
                  <p className="text-xs font-bold text-emerald-soft mb-1.5">لماذا يهم مشروعنا؟</p>
                  <p className="text-xs text-mist-dim leading-loose">{open.why}</p>
                </div>
                <div className="rounded-xl border border-emerald/25 bg-emerald/5 p-3.5">
                  <p className="text-xs font-bold text-emerald-soft mb-1.5">كيف استفدت منه منصة أفق؟</p>
                  <p className="text-xs text-mist-dim leading-loose">{open.use}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="chip bg-ink-700/70 text-mist-dim">اللغة: {open.lang}</span>
                  <span className="chip bg-ink-700/70 text-mist-dim">الرخصة: {open.license}</span>
                  <span className="chip bg-ink-700/70 text-mist-dim" dir="ltr">
                    <Star className="h-3 w-3 text-amber2" /> {open.stars}
                  </span>
                </div>
                {open.videoId && (
                  <div className="rounded-xl overflow-hidden border border-ink-600/50">
                    <div className="aspect-video">
                      <iframe
                        src={`https://www.youtube.com/embed/${open.videoId}`}
                        title={`شرح ${open.name}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                )}
                <a href={open.repo} target="_blank" rel="noreferrer" className="btn-primary w-full justify-center">
                  <Github className="h-4 w-4" />
                  افتح المشروع على GitHub
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// غرفة الفيديوهات: كل الشروح تعمل داخل المنصة
// ─────────────────────────────────────────────────────────────

export const VIDEOS: { id: string; title: string; desc: string }[] = [
  {
    id: 'lFdaJPl249g',
    title: 'ما هو إنترنت الأشياء؟',
    desc: 'أساس كل ما ستراه: كيف تتحول الأجهزة العادية إلى أجهزة ذكية تتحدث مع بعضها عبر الشبكة.',
  },
  {
    id: 'frjrK3LezF0',
    title: 'أنظمة إدارة المباني BMS وبروتوكولات الاتصال',
    desc: 'كيف تجبر شركة مكيفات مختلفة عن شركة إنارة أن تتحدثا لغة واحدة داخل مبنى واحد.',
  },
  {
    id: 'anVt0C7xqvY',
    title: 'شرح بروتوكول BACnet من الصفر',
    desc: 'لغة المباني الذكية العالمية: الرسائل، الأجهزة، وكيف يقرأ النظام قراءة ويكتب أمراً عبر الشبكة.',
  },
];

export function VideoRoom() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="videos" className="py-16 lg:py-24 relative bg-ink-850/40 border-t border-ink-600/40">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-emerald-soft text-sm font-medium mb-1 flex items-center justify-center gap-2" dir="ltr">
            <Youtube className="h-4 w-4" /> VIDEO ROOM
          </p>
          <h2 className="section-title !text-2xl md:!text-3xl flex items-center justify-center gap-2">
            <Play className="h-6 w-6 text-emerald-soft" />
            غرفة الفيديوهات — الشرح يعمل هنا داخل المنصة
          </h2>
          <p className="text-mist-dim mt-2 max-w-2xl mx-auto leading-relaxed">
            لا حاجة للخروج أو فتح نافذة جديدة: اضغط أي فيديو وشاهده هنا مباشرة، بالعربية وبأبسط
            لغة ممكنة، ثم عد لتجرب ما فهمته على مبنى أفق الحي.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {VIDEOS.map((v) => (
            <div key={v.id} className="glass-panel p-4 flex flex-col animate-fade-up">
              <div className="rounded-xl overflow-hidden border border-ink-600/50 mb-3">
                <div className="aspect-video">
                  <iframe
                    src={active === v.id ? `https://www.youtube.com/embed/${v.id}?autoplay=1` : `https://www.youtube.com/embed/${v.id}`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                    loading="lazy"
                  />
                </div>
              </div>
              <h3 className="font-bold text-mist text-sm mb-1">{v.title}</h3>
              <p className="text-xs text-mist-dim leading-relaxed flex-1">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// صفحة هدف المشروع: الهدف الغائي الشامل
// ─────────────────────────────────────────────────────────────

export function GoalPage() {
  return (
    <section id="goal" className="py-16 lg:py-24 relative bg-ink-850/40 border-t border-ink-600/40">
      <div className="max-w-5xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-emerald-soft text-sm font-medium mb-1 flex items-center justify-center gap-2" dir="ltr">
            <Target className="h-4 w-4" /> PROJECT MISSION
          </p>
          <h2 className="section-title !text-2xl md:!text-3xl">ما هدف هذا المشروع؟ ولماذا بُني أصلاً؟</h2>
        </div>

        <div className="glass-panel p-6 md:p-8 mb-6">
          <h3 className="font-bold text-emerald-soft mb-3">المشكلة: المبنى التقليدي صندوق أسود</h3>
          <p className="text-sm text-mist-dim leading-loose">
            في المبنى التقليدي، عندما يسخن المكيف كثيراً أو ينطفئ النور بلا سبب، لا أحد يعرف السبب
            ولا أين العطل بالضبط. كل نظام (تكييف، إنارة، حريق، مصاعد) يعمل بمعزل عن الآخر،
            وكل عطل يعني شكوى من مستخدم وتكلفة أعلى وفاتورة كهرباء تضخم شهرياً. الطالب الذي
            يدرس هذه الأنظمة لا يرى إلا مخططات على ورق.
          </p>
        </div>

        <div className="glass-panel p-6 md:p-8 mb-6">
          <h3 className="font-bold text-emerald-soft mb-3">الحل الذي بنيته هذه المنصة</h3>
          <p className="text-sm text-mist-dim leading-loose">
            «أفق الذكية» توأم رقمي كامل لمبنى من 3 طوابق و17 غرفة و75 جهازاً حياً. كل جهاز يتحدث
            لغة BACnet العالمية — نفس اللغة التي تتحدث بها ملايين المباني الحقيقية حول العالم.
            الطالب لا يقرأ عن هذه اللغة، بل يدخل المبنى، يطير بين الطوابق، يفتح غرفة غرفة، يضغط
            أي جهاز ليرى رسائله الحية، يكسر جهازاً ويصلحه، ويطفئ النور من هاتفه ليراه الجميع
            على شاشة القاعة فوراً.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {[
            {
              t: 'الهدف التعليمي',
              d: 'أن يفهم الطالب الذي يسمع عن "إنترنت الأشياء" أو "BACnet" لأول مرة كيف تعمل هذه التقنيات فعلاً — بالتجربة المباشرة وباللغة العربية البسيطة، لا بالمصطلحات.',
            },
            {
              t: 'الهدف العلمي',
              d: 'تنمذج طبقة اتصال حقيقية الخدمات: اكتشاف الأجهزة، قراءة الخصائص، كتابة الأوامر مع أولويات، إشعارات التغير COV، وإنذارات الأحداث — كما في أنظمة المباني الحقيقية تماماً.',
            },
            {
              t: 'الهدف العملي',
              d: 'إثبات أن فريقاً من الطلاب يستطيع بناء منصة متعددة المستخدمين: محاكاة حية، ثلاثي الأبعاد، مزامنة هواتف فورية، وقاعدة بيانات سحابية — بأدوات مجانية بالكامل.',
            },
            {
              t: 'الهدف المجتمعي',
              d: 'توفير محتوى تعليمي عربي مفتوح يغني الطالب العربي عن البحث بالمواقع الأجنبية، ويفتح له باب تخصص المباني الذكية — مجال يزداد الطلب عليه في المنطقة كل عام.',
            },
          ].map((g) => (
            <div key={g.t} className="glass-panel p-5">
              <p className="font-bold text-mist text-sm mb-2 flex items-center gap-2">
                <Target className="h-4 w-4 text-amber2" />
                {g.t}
              </p>
              <p className="text-xs text-mist-dim leading-loose">{g.d}</p>
            </div>
          ))}
        </div>

        <div className="glass-panel p-6 md:p-8">
          <h3 className="font-bold text-emerald-soft mb-3">ماذا خرجنا بها في النهاية؟</h3>
          <ul className="text-sm text-mist-dim leading-loose list-disc pr-5 space-y-1.5">
            <li>مبنى ثلاثي الأبعاد تفاعلي: 3 طوابق، مصعد يتحرك، موظفون لكل واحد منهم ملف وظيفي كامل.</li>
            <li>محرك محاكاة حي يغذي كل الشاشات: حرارة، رطوبة، ثاني أكسيد الكربون، حركة، دخان، طاقة.</li>
            <li>طبقة BACnet صادقة علمياً: تظهر رسائلها الحقيقية الصيغة لكل عملية يقوم بها المستخدم.</li>
            <li>مزامنة حقيقية بين هواتف الطلاب ولوحة المحاضر عبر قاعدة بيانات سحابية وبث لحظي.</li>
            <li>غرفة أبحاث بمشاريع مفتوحة المصدر حقيقية من GitHub يفتحها الطالب ويدرسها بنفسه.</li>
            <li>مسار تعليمي عربي متسلسل من الصفر مع فيديوهات تعمل داخل المنصة.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
