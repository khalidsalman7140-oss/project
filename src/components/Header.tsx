import { useEffect, useState } from 'react';
import { Building2, Github, Mail, Radio, Send } from 'lucide-react';

const NAV = [
  { href: '#home', label: 'الرئيسية' },
  { href: '#goal', label: 'هدف المشروع' },
  { href: '#walkthrough', label: 'ادخل المبنى' },
  { href: '#twin', label: 'غرفة العمليات' },
  { href: '#staff', label: 'فريق المبنى' },
  { href: '#research', label: 'غرفة الأبحاث' },
  { href: '#videos', label: 'الفيديوهات' },
  { href: '#learn', label: 'المسار التعليمي' },
  { href: '#session', label: 'جلسة الطلاب' },
];

export default function Header({ liveHealth }: { liveHealth: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-900/90 backdrop-blur-xl border-b border-ink-600/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2.5 shrink-0">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-emerald/15 border border-emerald/30">
            <Building2 className="h-5 w-5 text-emerald-soft" />
            <span className="absolute -top-0.5 -left-0.5 h-2 w-2 rounded-full bg-emerald animate-pulse-soft" />
          </span>
          <span className="leading-tight">
            <span className="block font-bold text-mist text-sm">أفق الذكية</span>
            <span className="block text-[10px] text-mist-faint font-display tracking-wider">OFUQ SMART SYSTEMS</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="px-3.5 py-2 rounded-lg text-sm text-mist-dim hover:text-emerald-soft hover:bg-emerald/5 transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden lg:inline-flex chip bg-emerald/10 text-emerald-soft border border-emerald/20">
            <Radio className="h-3 w-3 animate-pulse-soft" />
            صحة المبنى {liveHealth}%
          </span>
          <a href="#session" className="btn-primary !px-4 !py-2 text-sm">
            انضم للجلسة
          </a>
          <button
            className="md:hidden btn-ghost !p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="القائمة"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden border-t border-ink-600/50 bg-ink-900/95 backdrop-blur-xl px-4 py-3 flex flex-col gap-1">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm text-mist-dim hover:text-emerald-soft hover:bg-emerald/5"
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink-600/50 bg-ink-850">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Building2 className="h-5 w-5 text-emerald-soft" />
            <span className="font-bold text-mist">أفق الذكية</span>
          </div>
          <p className="text-sm text-mist-dim leading-relaxed">
            منصة تعليمية تفاعلية لإنترنت الأشياء والمباني الذكية — من المبنى التقليدي إلى المبنى
            الذكي باستخدام بروتوكول BACnet.
          </p>
          <p className="mt-3 text-xs text-mist-faint">
            محاكاة تعليمية — لا تمثل أجهزة مادية حقيقية
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-mist mb-3">روابط سريعة</p>
          <ul className="space-y-2 text-mist-dim">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-emerald-soft transition-colors">{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-mist mb-3">التواصل</p>
          <ul className="space-y-2.5 text-mist-dim">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-emerald" />
              <a href="mailto:Khalidsalman7140@gmail.com" className="hover:text-emerald-soft" dir="ltr">
                Khalidsalman7140@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2" dir="ltr">
              <Send className="h-4 w-4 text-emerald" />
              <a href="https://t.me/tqgskek" target="_blank" rel="noreferrer" className="hover:text-emerald-soft">
                @tqgskek
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Github className="h-4 w-4 text-emerald" />
              <a
                href="https://github.com/khalidsalman7140-oss"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-soft"
              >
                khalidsalman7140-oss
              </a>
            </li>
            <li className="text-mist-faint">الهاتف: <span dir="ltr">+967 783701365</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-600/50 py-4 text-center text-xs text-mist-faint">
        جميع الحقوق محفوظة © 2027 — المهندس خالد سلمان · الجمهورية اليمنية
      </div>
    </footer>
  );
}
