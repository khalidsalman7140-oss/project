import { useEffect } from 'react';
import { Activity, ArrowDown, Building2, Cpu, QrCode, ShieldCheck, Users, Zap } from 'lucide-react';
import Header, { Footer } from '@/components/Header';
import TwinConsole from '@/components/TwinConsole';
import StudentSession from '@/components/StudentSession';
import LearnSection from '@/components/LearnSection';
import BuildingWalkthrough from '@/components/BuildingWalkthrough';
import StaffSection from '@/components/StaffSection';
import { GoalPage, ResearchRoom, VideoRoom } from '@/components/Rooms';
import { engine } from '@/core/engine';
import { useEngineStats } from '@/core/useEngine';
import { BUILDINGHero } from '@/core/images';

function Hero() {
  const stats = useEngineStats();
  return (
    <section id="home" className="relative min-h-[100vh] flex items-center overflow-hidden pt-16">
      {/* Real building photo backdrop */}
      <div className="absolute inset-0">
        <img
          src={BUILDINGHero}
          alt="برج أفق الذكية"
          className="w-full h-full object-cover opacity-40"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(6,11,16,0.7), rgba(6,11,16,0.92), #060B10)',
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 lg:px-8 text-center py-20">
        <span className="chip bg-emerald/10 text-emerald-soft border border-emerald/25 mb-6 animate-fade-up backdrop-blur-md">
          <ShieldCheck className="h-3.5 w-3.5" />
          محاكاة تعليمية حية · وفق بروتوكول BACnet العالمي
        </span>
        <h1 className="text-4xl md:text-6xl font-bold leading-[1.25] mb-6 animate-fade-up">
          ادخل مبنى ذكياً حقيقياً
          <br />
          <span className="text-emerald-soft text-glow">وشاهد كل شيء بعينيك</span>
        </h1>
        <p className="text-mist-dim text-lg leading-loose max-w-2xl mx-auto mb-8 animate-fade-up">
          هذه ليست شرائح ولا صوراً ثابتة: مبنى كامل بطوابقه وغرفه وأجهزته يعمل الآن أمامك. ادخل أي
          غرفة، شاهد صورتها الحقيقية، افهم كل جهاز بشرح عربي بسيط، وجرّبه بنفسك بضغطة زر — من هواتفك
          أيضاً.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-up">
          <a href="#walkthrough" className="btn-primary text-base !px-7 !py-3">
            <Building2 className="h-5 w-5" />
            ادخل المبنى الآن
          </a>
          <a href="#learn" className="btn-ghost text-base !px-7 !py-3 backdrop-blur-md">
            تعلّم بالترتيب من الصفر
          </a>
          <a href="#session" className="btn-ghost text-base !px-7 !py-3 backdrop-blur-md">
            <QrCode className="h-5 w-5" />
            جلسة الطلاب
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-up">
          {[
            { icon: Cpu, label: 'جهاز ذكي يعمل الآن', value: String(stats.onlineDevices) },
            { icon: Zap, label: 'استهلاك الكهرباء (kW)', value: String(stats.totalKw) },
            { icon: Users, label: 'طالباً مشاركاً', value: String(engine.session.students.length) },
            { icon: Activity, label: 'صحة المبنى', value: `${stats.health}%` },
          ].map((s) => (
            <div key={s.label} className="glass-panel p-4 backdrop-blur-md">
              <s.icon className="h-5 w-5 text-emerald-soft mx-auto mb-2" />
              <p className="stat-num text-2xl font-bold text-mist">{s.value}</p>
              <p className="text-xs text-mist-faint mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <a
        href="#walkthrough"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-mist-faint hover:text-emerald-soft transition-colors animate-bounce"
        aria-label="انتقل للأسفل"
      >
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  );
}

export default function App() {
  const stats = useEngineStats();

  useEffect(() => {
    engine.start();
    return () => engine.stop();
  }, []);

  return (
    <div className="min-h-screen bg-ink-900 text-mist">
      <Header liveHealth={stats.health} />
      <main>
        <Hero />
        <GoalPage />
        <BuildingWalkthrough />
        <TwinConsole />
        <StaffSection />
        <ResearchRoom />
        <LearnSection />
        <VideoRoom />
        <StudentSession />

        <section className="py-14 bg-ink-850/50 border-t border-ink-600/40">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 grid md:grid-cols-3 gap-6 text-sm">
            <div className="glass-panel p-6">
              <h3 className="font-bold text-mist mb-2 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-soft" />
                شفافية علمية
              </h3>
              <p className="text-mist-dim leading-loose">
                هذه المنصة محاكاة تعليمية: طبقة BACnet صُممت وفق خدمات البروتوكول الحقيقية
                (Who-Is, ReadProperty, WriteProperty, COV) وليست اتصالاً بأجهزة مادية. كل ما تراه
                من بيانات وأحداث مُحاكى داخل المتصفح بصدق وشفافية.
              </p>
            </div>
            <div className="glass-panel p-6">
              <h3 className="font-bold text-mist mb-2 flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber2" />
                يعمل على أي جهاز
              </h3>
              <p className="text-mist-dim leading-loose">
                مصمم للهاتف واللوحي والحاسوب وشاشات القاعات الكبيرة. جرّب فتح الرابط من هاتفك: نفس
                الجلسة، نفس البيانات الحية، بواجهة معاد ترتيبها لشاشتك.
              </p>
            </div>
            <div className="glass-panel p-6">
              <h3 className="font-bold text-mist mb-2 flex items-center gap-2">
                <Users className="h-4 w-4 text-sky2" />
                جاهز للتطور
              </h3>
              <p className="text-mist-dim leading-loose">
                معمارية المحرك معزولة عن الواجهات: يمكن لاحقاً ربطها بمنصة إنترنت الأشياء الأشمل،
                أو بقاعدة بيانات لحفظ الجلسات، أو بمحاكي BACnet خارجي حقيقي.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
