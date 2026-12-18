import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Flame,
  Gauge,
  Lightbulb,
  Power,
  RefreshCw,
  Thermometer,
  Wind,
  Wrench,
  WifiOff,
  Zap,
} from 'lucide-react';
import BuildingScene from '@/components/BuildingScene';
import { StaffProfileModal } from '@/components/StaffDirectory';
import Sparkline from '@/components/Sparkline';
import StatCard from '@/components/StatCard';
import { engine } from '@/core/engine';
import { useEngineStats, useEngineTick } from '@/core/useEngine';
import { roomById, FLOORS } from '@/core/building';
import { STAFF, type StaffMember } from '@/core/staff';
import { serviceLabelAr } from '@/core/bacnet';
import type { Device, FloorId } from '@/core/types';

const KIND_LABEL: Record<string, string> = {
  temp_sensor: 'مستشعر حرارة',
  humidity_sensor: 'مستشعر رطوبة',
  co2_sensor: 'مستشعر CO₂',
  motion_sensor: 'مستشعر حركة',
  smoke_sensor: 'كاشف دخان',
  light: 'إضاءة',
  vav: 'وحدة تكييف',
  power_meter: 'عداد طاقة',
  camera: 'كاميرا',
  elevator: 'مصعد',
  fire_alarm: 'إنذار حريق',
};

function fmtValue(d: Device): string {
  const binary = ['light', 'camera', 'elevator', 'fire_alarm', 'motion_sensor', 'smoke_sensor'].includes(d.kind);
  if (binary) return d.on ? 'مُفعّل' : 'متوقف';
  return `${Math.round(d.value * 100) / 100} ${d.unit}`;
}

export default function TwinConsole() {
  useEngineTick();
  const stats = useEngineStats();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusFloor, setFocusFloor] = useState<number | null>(null);
  const [cinema, setCinema] = useState(false);
  const [filter, setFilter] = useState<FloorId | 'all'>('all');
  const [staffProfile, setStaffProfile] = useState<StaffMember | null>(null);

  const devices = engine.devices;
  const packets = engine.packets;
  const events = engine.events;

  const selected = devices.find((d) => d.id === selectedId) ?? null;
  const selectedRoom = selected ? roomById(selected.roomId) : null;

  const filteredDevices = useMemo(
    () => (filter === 'all' ? devices : devices.filter((d) => d.floor === filter)),
    [devices, filter],
  );

  return (
    <section id="twin" className="relative py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-emerald-soft text-sm font-medium mb-1" dir="ltr">LIVE DIGITAL TWIN</p>
            <h2 className="section-title !text-2xl md:!text-3xl">غرفة عمليات برج أفق — توأم رقمي حي</h2>
            <p className="text-mist-dim mt-2 max-w-2xl leading-relaxed">
              كل نقطة مضيئة جهاز حقيقي داخل المبنى مرتبط بمحرك المحاكاة وطبقة BACnet. جرّب بنفسك:
              اختر جهازاً، غيّر حالته، وراقب الرسائل وهي تنتقل إلى نظام الإدارة.
            </p>
          </div>
          <button
            className={`btn-ghost text-sm ${cinema ? '!border-emerald/60 !text-emerald-soft' : ''}`}
            onClick={() => setCinema((v) => !v)}
          >
            <Activity className="h-4 w-4" />
            {cinema ? 'إنهاء وضع العرض' : 'وضع العرض السينمائي'}
          </button>
        </div>

        {!cinema && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <StatCard icon={<Zap className="h-4 w-4" />} label="استهلاك الطاقة الحالي" value={String(stats.totalKw)} unit="kW" accent="#fbbf24" />
            <StatCard icon={<Thermometer className="h-4 w-4" />} label="متوسط الحرارة" value={String(stats.avgTemp)} unit="°C" accent="#38bdf8" />
            <StatCard icon={<Wind className="h-4 w-4" />} label="أحمال التكييف" value={String(stats.hvacLoad)} unit="%" accent="#2dd4bf" />
            <StatCard
              icon={<Gauge className="h-4 w-4" />}
              label="مؤشر صحة المبنى"
              value={String(stats.health)}
              unit="/100"
              accent={stats.health > 75 ? '#10b981' : stats.health > 40 ? '#f59e0b' : '#ef4444'}
            />
          </div>
        )}

        <div className={`grid gap-4 ${cinema ? 'grid-cols-1' : 'lg:grid-cols-3'}`}>
          <div className={`${cinema ? 'h-[70vh]' : 'lg:col-span-2 h-[420px] md:h-[520px]'} glass-panel overflow-hidden relative`}>
            <BuildingScene
              className="absolute inset-0"
              onDeviceClick={(id) => setSelectedId(id)}
              onStaffClick={(sid) => setStaffProfile(STAFF.find((m) => m.id === sid) ?? null)}
              focusFloor={cinema ? null : focusFloor}
            />
            <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
              <button
                onClick={() => setFocusFloor(null)}
                className={`chip border backdrop-blur-md transition-colors ${
                  focusFloor === null
                    ? 'bg-emerald/20 border-emerald/50 text-emerald-soft'
                    : 'bg-ink-900/70 border-ink-600/60 text-mist-dim hover:text-mist'
                }`}
              >
                المبنى كامل
              </button>
              {FLOORS.map((f, i) => (
                <button
                  key={f.id}
                  onClick={() => setFocusFloor(i)}
                  className={`chip border backdrop-blur-md transition-colors ${
                    focusFloor === i
                      ? 'bg-emerald/20 border-emerald/50 text-emerald-soft'
                      : 'bg-ink-900/70 border-ink-600/60 text-mist-dim hover:text-mist'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
            {engine.fireMode && (
              <div className="absolute top-3 left-3 z-10 chip bg-rose2/20 border border-rose2/50 text-rose2 animate-pulse-soft">
                <Flame className="h-3.5 w-3.5" />
                وضع الطوارئ — إخلاء
              </div>
            )}
            <div className="absolute bottom-3 right-3 z-10 text-[10px] text-mist-faint bg-ink-900/70 backdrop-blur-md rounded-lg px-2.5 py-1.5 border border-ink-600/50">
              اسحب للدوران · انقر أي جهاز لتفاصيله · انقر أي شخص لملفه الوظيفي
            </div>
          </div>

          {!cinema && (
            <div className="flex flex-col gap-4 min-h-0">
              <div className="glass-panel p-4 flex-1 overflow-y-auto max-h-[300px]">
                {selected ? (
                  <div className="animate-fade-up">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <p className="font-bold text-mist">{selected.name}</p>
                        <p className="text-xs text-mist-faint mt-0.5">
                          {selectedRoom?.name} · {KIND_LABEL[selected.kind]}
                        </p>
                      </div>
                      <span
                        className={`chip ${
                          selected.status === 'online'
                            ? 'bg-emerald/15 text-emerald-soft'
                            : selected.status === 'fault'
                              ? 'bg-rose2/15 text-rose2'
                              : 'bg-amber2/15 text-amber2'
                        }`}
                      >
                        {selected.status === 'online' ? 'متصل' : selected.status === 'fault' ? 'عطل' : 'غير متصل'}
                      </span>
                    </div>
                    <div className="rounded-xl bg-ink-900/70 border border-ink-600/50 p-3 mb-3">
                      <p className="text-xs text-mist-faint mb-1">BACnet Device Instance</p>
                      <p className="stat-num text-emerald-soft text-lg" dir="ltr">
                        {selected.deviceId} · {selected.bacnetObject.objectType}:{selected.bacnetObject.objectNumber}
                      </p>
                      <p className="text-xs text-mist-faint mt-1">
                        الخصائص: Present_Value · Status_Flags · Out_Of_Service
                      </p>
                    </div>
                    <div className="rounded-xl bg-ink-900/70 border border-ink-600/50 p-3 mb-3">
                      <p className="text-xs text-mist-faint mb-2">القراءة الحالية</p>
                      <p className="stat-num text-2xl font-bold text-mist">{fmtValue(selected)}</p>
                      <Sparkline data={selected.history} color="#2dd4bf" height={36} className="mt-2" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selected.kind === 'light' && (
                        <button className="btn-primary !px-4 !py-2 text-sm" onClick={() => engine.setLight(selected.id, !selected.on)}>
                          <Lightbulb className="h-4 w-4" />
                          {selected.on ? 'إطفاء' : 'تشغيل'}
                        </button>
                      )}
                      {selected.kind === 'vav' && (
                        <>
                          <button className="btn-ghost text-sm" onClick={() => engine.toggleVav(selected.id)}>
                            <Power className="h-4 w-4" />
                            {selected.on ? 'إيقاف' : 'تشغيل'}
                          </button>
                          <div className="flex items-center gap-2 flex-1 min-w-[160px]">
                            <input
                              type="range"
                              min={16}
                              max={30}
                              step={0.5}
                              value={selected.setpoint ?? 23}
                              onChange={(e) => engine.setSetpoint(selected.id, Number(e.target.value))}
                              className="flex-1 accent-emerald"
                              dir="ltr"
                            />
                            <span className="stat-num text-sm text-emerald-soft w-14" dir="ltr">
                              {selected.setpoint}°C
                            </span>
                          </div>
                        </>
                      )}
                      {selected.status === 'fault' ? (
                        <button className="btn-ghost text-sm !text-emerald-soft" onClick={() => engine.repairDevice(selected.id)}>
                          <Wrench className="h-4 w-4" />
                          إصلاح
                        </button>
                      ) : (
                        <>
                          <button className="btn-ghost text-sm !text-amber2" onClick={() => engine.injectFault(selected.id)}>
                            <AlertTriangle className="h-4 w-4" />
                            حقن عطل
                          </button>
                          <button className="btn-ghost text-sm" onClick={() => engine.toggleOffline(selected.id)}>
                            <WifiOff className="h-4 w-4" />
                            قطع الاتصال
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-8 text-mist-faint">
                    <Thermometer className="h-8 w-8 mb-3 opacity-40" />
                    <p className="text-sm">اختر جهازاً من المشهد ثلاثي الأبعاد</p>
                    <p className="text-xs mt-1">أو من قائمة الأجهزة بالأسفل</p>
                  </div>
                )}
              </div>

              <div className="glass-panel p-4 flex-1 min-h-[220px] flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-bold text-mist text-sm flex items-center gap-2">
                    <Activity className="h-4 w-4 text-emerald-soft" />
                    حركة BACnet الحية
                  </p>
                  <span className="chip bg-emerald/10 text-emerald-soft border border-emerald/20 text-[10px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse-soft" />
                    BACnet/IP 47808
                  </span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-1.5 text-[11px] max-h-[180px]" dir="ltr">
                  {packets.slice(0, 14).map((p) => (
                    <div
                      key={p.id}
                      className={`rounded-lg px-2.5 py-1.5 border font-display ${
                        p.direction === 'up' ? 'bg-teal-glow/5 border-teal-glow/20 text-teal-glow' : 'bg-sky2/5 border-sky2/20 text-sky2'
                      }`}
                    >
                      <span className="opacity-60">{p.direction === 'up' ? '↑' : '↓'}</span>{' '}
                      <span className="font-semibold">{p.service}</span>{' '}
                      <span className="opacity-70">
                        {p.from === 'BMS' ? 'BMS' : p.from.split(':')[1]} → {p.to === 'BMS' ? 'BMS' : p.to.split(':')[1]}
                      </span>
                      <span className="opacity-50 block truncate">{p.payload}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {!cinema && (
          <div className="grid lg:grid-cols-3 gap-4 mt-4">
            <div className="lg:col-span-2 glass-panel p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="font-bold text-mist text-sm">أجهزة المبنى ({filteredDevices.length})</p>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setFilter('all')}
                    className={`chip text-[10px] ${filter === 'all' ? 'bg-emerald/20 text-emerald-soft' : 'bg-ink-700 text-mist-dim'}`}
                  >
                    الكل
                  </button>
                  {FLOORS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFilter(f.id)}
                      className={`chip text-[10px] ${filter === f.id ? 'bg-emerald/20 text-emerald-soft' : 'bg-ink-700 text-mist-dim'}`}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-2 max-h-[300px] overflow-y-auto pl-1">
                {filteredDevices.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedId(d.id)}
                    className={`text-right rounded-xl border p-3 transition-all hover:-translate-y-0.5 ${
                      selectedId === d.id ? 'border-emerald/60 bg-emerald/10' : 'border-ink-600/60 bg-ink-900/50 hover:border-emerald/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-xs font-semibold text-mist truncate">{d.name}</span>
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          d.status === 'online' ? 'bg-emerald' : d.status === 'fault' ? 'bg-rose2 animate-pulse-soft' : 'bg-ink-500'
                        }`}
                      />
                    </div>
                    <p className="stat-num text-[11px] text-mist-dim mt-1" dir="ltr">
                      {fmtValue(d)}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="glass-panel p-4">
                <p className="font-bold text-mist text-sm mb-3 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber2" />
                  سجل الأحداث والإنذارات
                </p>
                <div className="space-y-1.5 max-h-[180px] overflow-y-auto text-xs">
                  {events.slice(0, 12).map((e) => (
                    <div key={e.id} className="rounded-lg border border-ink-600/40 bg-ink-900/50 px-2.5 py-1.5">
                      <span
                        className={`inline-block h-1.5 w-1.5 rounded-full ml-1.5 ${
                          e.severity === 'error'
                            ? 'bg-rose2'
                            : e.severity === 'warning'
                              ? 'bg-amber2'
                              : e.severity === 'success'
                                ? 'bg-emerald'
                                : 'bg-sky2'
                        }`}
                      />
                      <span className="text-mist-dim">{e.message}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-panel p-4">
                <p className="font-bold text-mist text-sm mb-2 flex items-center gap-2">
                  <Flame className="h-4 w-4 text-rose2" />
                  طاولة طوارئ الحريق
                </p>
                <p className="text-xs text-mist-dim leading-relaxed mb-3">
                  جرّب دورة حياة كاملة: كشف دخان ← تفعيل الإنذار ← إضاءة الإخلاء ← إعادة التشغيل.
                </p>
                <div className="flex gap-2">
                  <button
                    className="btn-ghost flex-1 text-sm !border-rose2/40 !text-rose2 hover:!bg-rose2/10"
                    onClick={() => engine.simulateSmoke('G-dc')}
                    disabled={engine.fireMode}
                  >
                    <Flame className="h-4 w-4" />
                    محاكاة حريق
                  </button>
                  <button className="btn-ghost flex-1 text-sm" onClick={() => engine.resetFire()} disabled={!engine.fireMode}>
                    <RefreshCw className="h-4 w-4" />
                    إعادة الضبط
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {staffProfile && <StaffProfileModal member={staffProfile} onClose={() => setStaffProfile(null)} />}

        <p className="text-center text-[11px] text-mist-faint mt-6">
          الخدمات المرئية أعلاه:{' '}
          {['ReadProperty', 'WriteProperty', 'COV Notification', 'Who-Is', 'I-Am', 'Event Notification']
            .map((s) => serviceLabelAr(s))
            .join(' · ')}
        </p>
      </div>
    </section>
  );
}
