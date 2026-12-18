import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Award, Lightbulb, MonitorPlay, Play, QrCode, Radio, Square, Target, Thermometer, Trophy, UserPlus, Users } from 'lucide-react';
import { engine } from '@/core/engine';
import { useEngineTick } from '@/core/useEngine';
import { roomById } from '@/core/building';
import { cloud, type CloudAction, type CloudStudent } from '@/core/cloud';

function useQR(text: string): string {
  const [url, setUrl] = useState('');
  useEffect(() => {
    QRCode.toDataURL(text, { width: 240, margin: 1, color: { dark: '#060B10', light: '#E6F1EE' } }).then(setUrl);
  }, [text]);
  return url;
}

function newCode(): string {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let c = '';
  for (let i = 0; i < 6; i++) c += chars[Math.floor(Math.random() * chars.length)];
  return c;
}

export default function StudentSession() {
  useEngineTick();
  const [code, setCode] = useState('OFUQ-01');
  const [started, setStarted] = useState(false);
  const [joinName, setJoinName] = useState('');
  const [myName, setMyName] = useState<string | null>(null);
  const [myStudentId, setMyStudentId] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const [cloudStudents, setCloudStudents] = useState<CloudStudent[]>([]);
  const [cloudActions, setCloudActions] = useState<CloudAction[]>([]);
  const codeRef = useRef(code);
  codeRef.current = code;

  // Live cross-device sync: subscribe to database changes for this session.
  const refresh = useCallback(async () => {
    const c = codeRef.current;
    setCloudStudents(await cloud.fetchStudents(c));
    setCloudActions(await cloud.fetchActions(c));
  }, []);

  useEffect(() => {
    refresh();
    const s1 = cloud.subscribeStudents(code, () => void refresh());
    const s2 = cloud.subscribeActions(code, () => void refresh());
    return () => {
      s1.unsubscribe();
      s2.unsubscribe();
    };
  }, [code, refresh]);

  const session = engine.session;
  const challengeTarget = useMemo(
    () => engine.devices.find((d) => d.id === session.challengeTargetId) ?? null,
    [session.challengeTargetId, engine.devices],
  );

  const joinUrl = `${window.location.origin}${window.location.pathname}?session=${code}`;
  const qr = useQR(joinUrl);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('session')) setStarted(true);
  }, []);

  function join() {
    const name = joinName.trim();
    if (!name) return;
    const id = engine.joinStudent(name);
    setMyStudentId(id);
    setMyName(name);
    void cloud.join(code, name).then(() => refresh());
    setActionMsg(`أهلاً ${name}! أنت الآن داخل نظام المبنى، وعملياتك ستظهر على شاشة المحاضر فوراً.`);
  }

  function doAction(fn: () => void, msg: string, points = 5) {
    if (!myStudentId || !myName) return;
    fn();
    engine.addStudentAction(myStudentId, msg, '', points);
    void cloud.sendAction(code, myName, msg, '', points).then(() => refresh());
    setActionMsg(`${msg} — تم التنفيذ عبر BACnet (+${points} نقاط)`);
  }

  function guessFault(deviceId: string) {
    if (!myStudentId || !myName || !session.challengeActive) return;
    if (deviceId === session.challengeTargetId) {
      engine.endChallenge(myStudentId);
      void cloud.sendAction(code, myName, 'اكتشف العطل الخفي!', '', 25).then(() => refresh());
      setActionMsg('🏆 أصبت! اكتشفت العطل الخفي وحصلت على 25 نقطة');
    } else {
      engine.addStudentAction(myStudentId, 'محاولة اكتشاف عطل', '', -2);
      void cloud.sendAction(code, myName, 'محاولة اكتشاف عطل', '', -2).then(() => refresh());
      setActionMsg('ليس هذا الجهاز — حاول مرة أخرى (-2)');
    }
  }

  const controllableLights = engine.devices.filter((d) => d.kind === 'light' && d.status === 'online').slice(0, 4);
  const controllableVavs = engine.devices.filter((d) => d.kind === 'vav' && d.status === 'online').slice(0, 3);
  const sensorCandidates = engine.devices
    .filter((d) => (d.kind === 'temp_sensor' || d.kind === 'co2_sensor') && d.status === 'online')
    .slice(0, 6);

  return (
    <section id="session" className="py-16 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-emerald-soft text-sm font-medium mb-1" dir="ltr">LIVE CLASSROOM SESSION</p>
          <h2 className="section-title !text-2xl md:!text-3xl">جلسة الطلاب التفاعلية — الهاتف يصبح لوحة تحكم</h2>
          <p className="text-mist-dim mt-2 max-w-2xl mx-auto leading-relaxed">
            يمسح الطلاب رمز QR فيظهر مبنى أفق على هواتفهم مباشرة: يغيّرون الإضاءة والتكييف، يرسلون
            قراءات، ويشاركون في مسابقة اصطياد الأعطال. كل عملية تظهر فوراً على شاشة المحاضر.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* Host panel: QR */}
          <div className="glass-panel p-6 flex flex-col items-center text-center">
            <p className="font-bold text-mist mb-1 flex items-center gap-2">
              <QrCode className="h-4 w-4 text-emerald-soft" />
              لوحة المحاضر
            </p>
            <p className="text-xs text-mist-faint mb-4">امسح للانضمام بجلسة رمز</p>
            <div className="rounded-2xl bg-mist p-3 shadow-glow">
              {qr && <img src={qr} alt="رمز الانضمام للجلسة" width={200} height={200} className="rounded-lg" />}
            </div>
            <p className="stat-num text-emerald-soft text-xl mt-4 tracking-[0.3em]" dir="ltr">{code}</p>
            <div className="flex gap-2 mt-3 w-full">
              <button
                className={`flex-1 text-sm ${started ? 'btn-ghost !text-rose2 !border-rose2/40' : 'btn-primary'}`}
                onClick={() => setStarted((v) => !v)}
              >
                {started ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {started ? 'إنهاء الجلسة' : 'بدء الجلسة'}
              </button>
              <button className="btn-ghost text-sm" onClick={() => setCode(newCode())}>
                رمز جديد
              </button>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-mist-dim">
              <Users className="h-3.5 w-3.5 text-emerald" />
              {cloudStudents.length} طالباً منضمّاً عبر الهواتف
            </div>
            <p className="mt-2 text-[10px] text-mist-faint leading-relaxed">
              مزامنة سحابية حقيقية: أي طالب يمسح الرمز من هاتفه يظهر هنا تلقائياً، وعملياته تصل هذه الشاشة لحظياً.
            </p>
          </div>

          {/* Student phone UI */}
          <div className="glass-panel p-6">
            <p className="font-bold text-mist mb-1">واجهة الطالب</p>
            <p className="text-xs text-mist-faint mb-4">هكذا تظهر التجربة على هاتف الطالب</p>
            {!myStudentId ? (
              <div className="space-y-3 max-w-xs mx-auto">
                <input
                  className="input-dark"
                  placeholder="اكتب اسمك للانضمام"
                  value={joinName}
                  onChange={(e) => setJoinName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && join()}
                />
                <button className="btn-primary w-full" onClick={join} disabled={!joinName.trim()}>
                  <UserPlus className="h-4 w-4" />
                  انضمام للجلسة
                </button>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-up">
                {actionMsg && (
                  <div className="rounded-xl bg-emerald/10 border border-emerald/30 text-emerald-soft text-xs px-3 py-2">
                    {actionMsg}
                  </div>
                )}
                <div>
                  <p className="text-xs text-mist-dim mb-2 flex items-center gap-1.5">
                    <Lightbulb className="h-3.5 w-3.5 text-amber2" /> تحكم بالإضاءة
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {controllableLights.map((d) => (
                      <button
                        key={d.id}
                        onClick={() =>
                          doAction(() => engine.setLight(d.id, !d.on), `${d.name}: ${d.on ? 'إطفاء' : 'تشغيل'}`)
                        }
                        className={`rounded-xl border px-3 py-2 text-xs transition-all active:scale-95 ${
                          d.on ? 'border-amber2/50 bg-amber2/10 text-amber2' : 'border-ink-600 bg-ink-900/60 text-mist-dim'
                        }`}
                      >
                        {d.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-mist-dim mb-2 flex items-center gap-1.5">
                    <Thermometer className="h-3.5 w-3.5 text-sky2" /> اضبط التكييف
                  </p>
                  <div className="space-y-2">
                    {controllableVavs.map((d) => (
                      <div
                        key={d.id}
                        className="flex items-center gap-2 rounded-xl border border-ink-600/60 bg-ink-900/50 px-3 py-2"
                      >
                        <span className="text-xs text-mist-dim flex-1 truncate">{d.name}</span>
                        <button
                          className="btn-ghost !p-1.5 text-xs"
                          onClick={() =>
                            doAction(() => engine.setSetpoint(d.id, (d.setpoint ?? 23) - 1), `${d.name}: تبريد`)
                          }
                        >
                          −
                        </button>
                        <span className="stat-num text-xs text-sky2 w-10" dir="ltr">{d.setpoint}°</span>
                        <button
                          className="btn-ghost !p-1.5 text-xs"
                          onClick={() =>
                            doAction(() => engine.setSetpoint(d.id, (d.setpoint ?? 23) + 1), `${d.name}: تدفئة`)
                          }
                        >
                          +
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Leaderboard + feed */}
          <div className="glass-panel p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="font-bold text-mist flex items-center gap-2">
                <Trophy className="h-4 w-4 text-amber2" />
                لوحة الصدارة المباشرة
              </p>
              <button
                className={`chip text-[10px] ${
                  session.challengeActive
                    ? 'bg-rose2/15 text-rose2 border border-rose2/30'
                    : 'bg-emerald/10 text-emerald-soft border border-emerald/20'
                }`}
                onClick={() => (session.challengeActive ? engine.endChallenge(null) : engine.startChallenge())}
              >
                <Target className="h-3 w-3" />
                {session.challengeActive ? 'إيقاف التحدي' : 'تحدي عطل جديد'}
              </button>
            </div>

            {session.challengeActive && challengeTarget && (
              <div className="rounded-xl border border-amber2/40 bg-amber2/10 p-3 mb-4 animate-fade-up">
                <p className="text-xs font-semibold text-amber2 mb-2">🎯 عطل خفي في أحد هذه الأجهزة — من يجده؟</p>
                <div className="flex flex-wrap gap-1.5">
                  {engine.devices
                    .filter((d) => d.status === 'fault')
                    .map((d) => (
                      <button
                        key={d.id}
                        className="chip bg-ink-900/70 border border-ink-600/60 text-mist-dim hover:text-amber2 text-[10px]"
                        onClick={() => guessFault(d.id)}
                      >
                        {d.name}
                      </button>
                    ))}
                </div>
              </div>
            )}

            <div className="space-y-2 mb-4 max-h-[140px] overflow-y-auto">
              {cloudStudents.length === 0 && (
                <p className="text-xs text-mist-faint text-center py-4">لا يوجد طلاب بعد عبر الهواتف — كن أول من يمسح الرمز!</p>
              )}
              {cloudStudents.map((s, i) => (
                <div
                  key={s.id}
                  className="flex items-center gap-3 rounded-xl border border-ink-600/50 bg-ink-900/50 px-3 py-2"
                >
                  <span
                    className={`stat-num text-sm font-bold ${
                      i === 0 ? 'text-amber2' : i === 1 ? 'text-mist-dim' : 'text-mist-faint'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm text-mist flex-1 truncate">{s.name}</span>
                  <span className="stat-num text-sm text-emerald-soft">{s.points}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-mist-dim mb-2 flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5 text-emerald" /> آخر العمليات المباشرة
            </p>
            <div className="space-y-1 max-h-[130px] overflow-y-auto text-[11px]">
              {cloudActions.slice(0, 8).map((a) => (
                <div key={a.id} className="rounded-lg bg-ink-900/60 border border-ink-600/40 px-2.5 py-1.5 text-mist-dim">
                  <span className="text-emerald-soft font-medium">{a.student_name}</span> — {a.action}
                  <span className={`stat-num mr-2 ${a.points >= 0 ? 'text-emerald' : 'text-rose2'}`}>
                    {a.points >= 0 ? '+' : ''}{a.points}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Instructor live monitor: everything from student phones, in realtime */}
        <div className="glass-panel p-6 mt-4 animate-fade-up">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="font-bold text-mist flex items-center gap-2">
              <MonitorPlay className="h-4 w-4 text-emerald-soft" />
              شاشة المشاهدة — كل ما يحدث من هواتف الطلاب يظهر هنا فوراً
            </p>
            <span className="chip bg-emerald/10 text-emerald-soft border border-emerald/20 text-[10px]">
              <Radio className="h-3 w-3 animate-pulse-soft" />
              بث لحظي مفعّل
            </span>
          </div>
          {cloudActions.length === 0 ? (
            <p className="text-xs text-mist-faint text-center py-6">
              في انتظار عمليات الطلاب… اطلب من الطلاب مسح رمز QR وتغيير الإضاءة أو التكييف من هواتفهم، وستظهر عملياتهم هنا في نفس اللحظة.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {cloudActions.slice(0, 9).map((a) => (
                <div key={a.id} className="rounded-xl border border-ink-600/50 bg-ink-900/60 p-3">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-emerald-soft truncate">{a.student_name}</span>
                    <span className={`stat-num text-xs ${a.points >= 0 ? 'text-emerald' : 'text-rose2'}`}>
                      {a.points >= 0 ? '+' : ''}{a.points}
                    </span>
                  </div>
                  <p className="text-[11px] text-mist-dim">{a.action}</p>
                  <p className="text-[10px] text-mist-faint mt-1" dir="ltr">
                    {new Date(a.created_at).toLocaleTimeString('ar')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {myStudentId && (
          <div className="glass-panel p-6 mt-4 animate-fade-up">
            <p className="font-bold text-mist mb-1">مختبر إرسال القراءات</p>
            <p className="text-xs text-mist-faint mb-4">
              اضغط لأي مستشعر لإرسال قراءة فورية عبر خدمة COV Notification وشاهدها تصل إلى نظام الإدارة
            </p>
            <div className="flex flex-wrap gap-2">
              {sensorCandidates.map((d) => (
                <button
                  key={d.id}
                  onClick={() =>
                    doAction(
                      () => {
                        d.value = d.value * 1.08 + 0.4;
                        d.history.push(Math.round(d.value * 100) / 100);
                      },
                      `إرسال قراءة ${d.name}`,
                      3,
                    )
                  }
                  className="btn-ghost text-xs"
                >
                  {d.name} <span className="stat-num text-mist-faint" dir="ltr">{Math.round(d.value)}{d.unit}</span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-mist-faint mt-3">
              الغرف المرتبطة: {sensorCandidates.slice(0, 3).map((d) => roomById(d.roomId)?.name).filter(Boolean).join(' · ')}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
