import { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  DoorOpen,
  Eye,
  Gauge,
  Lightbulb,
  MapPin,
  Power,
  Thermometer,
  Users,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { engine } from '@/core/engine';
import { useEngineTick } from '@/core/useEngine';
import { FLOORS, ROOMS } from '@/core/building';
import { roomImage } from '@/core/images';
import type { Device, Room } from '@/core/types';

// ─────────────────────────────────────────────────────────────
// "ادخل المبنى": a photo-real walkthrough. Pick a floor, enter a
// real room photo, see every device inside with a plain-Arabic
// explanation of what it does and live values, and control it.
// ─────────────────────────────────────────────────────────────

const KIND_LABEL: Record<string, string> = {
  temp_sensor: 'مستشعر الحرارة',
  humidity_sensor: 'مستشعر الرطوبة',
  co2_sensor: 'مستشعر جودة الهواء CO₂',
  motion_sensor: 'مستشعر الحركة',
  smoke_sensor: 'كاشف الدخان',
  light: 'لوحة الإضاءة',
  vav: 'وحدة التكييف',
  power_meter: 'عداد الكهرباء',
  camera: 'كاميرا المراقبة',
  elevator: 'المصعد',
  fire_alarm: 'لوحة إنذار الحريق',
};

// Plain-Arabic explanation for every device kind
const KIND_EXPLAIN: Record<string, string> = {
  temp_sensor:
    'هذا الجهاز يقيس مدى سخونة أو برودة الغرفة، ويرسل الرقم لنظام الإدارة كل لحظة. مثل "ترمومتر ذكي" لا ينام.',
  humidity_sensor:
    'يقيس نسبة بخار الماء في الهواء. إذا زادت، نشعر بالكتانة؛ وإذا نقصت، نشع بالجفاف. يساعد التكييف على ضبط الهواء المريح.',
  co2_sensor:
    'يقيس نقاء الهواء. كلما زاد عدد الأشخاص في الغرفة، زاد ثاني أكسيد الكربون فيصبح التنفس أصعب فيشعر الناس بالتعب والنعاس.',
  motion_sensor:
    'عين لا تنام: يكتشف وجود أشخاص في الغرفة. إذا لم يجد أحداً، يخبر النظام ليطفئ الإضاءة ويوفر الكهرباء.',
  smoke_sensor:
    'حارس السلامة: بمجرد شمّه دخاناً يصرخ فوراً ليشغّل صفارة الإنذار في المبنى كله.',
  light:
    'مصابيح الغرفة. يمكنك تشغيلها أو إطفاؤها بضغطة، والنظام الذكي يطفئها تلقائياً عند خلو الغرفة.',
  vav: 'صمام تكييف ذكي: يدفع الهواء البارد إلى الغرفة ويفتح ويغلق حسب الحرارة المطلوبة.',
  power_meter:
    'عداد يخبرنا كم تستهلك الغرفة من كهرباء الآن بالكيلوواط — مثل فاتورة الكهرباء لكن لحظة بلحظة.',
  camera: 'كاميرا مراقبة تسجل ما يحدث في الغرفة لحماية المكان.',
  elevator: 'مصعد ذكي يخبر النظام في أي طابق هو الآن.',
  fire_alarm: 'لوحة القيادة لنظام الحريق في المبنى: تستقبل كل كواشف الدخان وتطلق الإنذار العام.',
};

function fmt(d: Device): string {
  const binary = ['light', 'camera', 'elevator', 'fire_alarm', 'motion_sensor', 'smoke_sensor'].includes(d.kind);
  if (binary) return d.on ? 'مُفعّل الآن' : 'متوقف';
  return `${Math.round(d.value * 100) / 100} ${d.unit}`;
}

const STATUS_AR: Record<string, string> = {
  online: 'يعمل بشكل سليم',
  fault: 'متعطل — يحتاج صيانة',
  offline: 'غير متصل بالشبكة',
};

function DeviceRow({ d }: { d: Device }) {
  const [open, setOpen] = useState(false);
  const statusColor =
    d.status === 'online' ? 'bg-emerald' : d.status === 'fault' ? 'bg-rose2' : 'bg-ink-500';

  return (
    <div className={`rounded-2xl border transition-all ${open ? 'border-emerald/50 bg-emerald/5' : 'border-ink-600/60 bg-ink-900/50'}`}>
      <button className="w-full text-right p-4" onClick={() => setOpen((v) => !v)}>
        <div className="flex items-center gap-3">
          <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${statusColor} ${d.status === 'fault' ? 'animate-pulse-soft' : ''}`} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-mist truncate">
              {KIND_LABEL[d.kind]} — {d.name}
            </p>
            <p className="text-[11px] text-mist-faint mt-0.5">{STATUS_AR[d.status]}</p>
          </div>
          <span className="stat-num text-sm text-emerald-soft shrink-0" dir="ltr">{fmt(d)}</span>
          <ArrowLeft className={`h-4 w-4 text-mist-faint transition-transform ${open ? '-rotate-90' : ''}`} />
        </div>
      </button>

      {open && (
        <div className="px-4 pb-4 animate-fade-up">
          <div className="rounded-xl bg-ink-800/80 border border-ink-600/50 p-3.5 mb-3">
            <p className="text-xs font-bold text-sky2 mb-1.5 flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5" /> ماذا يفعل هذا الجهاز؟ (بالعربية البسيطة)
            </p>
            <p className="text-xs text-mist-dim leading-loose">{KIND_EXPLAIN[d.kind]}</p>
          </div>

          <div className="rounded-xl bg-ink-800/80 border border-ink-600/50 p-3.5 mb-3">
            <p className="text-xs font-bold text-emerald-soft mb-1.5">ماذا يحدث الآن داخل هذا الجهاز؟</p>
            <ul className="text-xs text-mist-dim space-y-1.5 leading-relaxed" dir="rtl">
              <li>• رقم التعريف في بروتوكول BACnet: <span className="stat-num text-mist" dir="ltr">{d.deviceId}</span></li>
              <li>• نوع الكائن: <span className="stat-num text-mist" dir="ltr">{d.bacnetObject.objectType}</span></li>
              <li>• القيمة الحالية التي يرسلها: <span className="stat-num text-emerald-soft" dir="ltr">{fmt(d)}</span></li>
              {d.kind === 'vav' && (
                <li>• درجة الحرارة المطلوبة (Setpoint): <span className="stat-num text-sky2" dir="ltr">{d.setpoint}°C</span></li>
              )}
            </ul>
          </div>

          {/* controls with plain-Arabic labels */}
          <div className="flex flex-wrap gap-2">
            {d.kind === 'light' && (
              <button className="btn-primary text-sm" onClick={() => engine.setLight(d.id, !d.on)}>
                <Lightbulb className="h-4 w-4" />
                {d.on ? 'أطفئ الإضاءة' : 'شغّل الإضاءة'}
              </button>
            )}
            {d.kind === 'vav' && (
              <>
                <button className="btn-ghost text-sm" onClick={() => engine.toggleVav(d.id)}>
                  <Power className="h-4 w-4" />
                  {d.on ? 'أوقف التكييف' : 'شغّل التكييف'}
                </button>
                <div className="flex items-center gap-2 flex-1 min-w-[170px] rounded-xl border border-ink-600 bg-ink-800 px-3">
                  <Thermometer className="h-4 w-4 text-sky2 shrink-0" />
                  <input
                    type="range"
                    min={16}
                    max={30}
                    step={0.5}
                    value={d.setpoint ?? 23}
                    onChange={(e) => engine.setSetpoint(d.id, Number(e.target.value))}
                    className="flex-1 accent-emerald"
                    dir="ltr"
                  />
                  <span className="stat-num text-xs text-sky2 w-12" dir="ltr">{d.setpoint}°C</span>
                </div>
              </>
            )}
            {d.status === 'fault' ? (
              <button className="btn-primary text-sm" onClick={() => engine.repairDevice(d.id)}>
                أصلح الجهاز الآن
              </button>
            ) : (
              <button className="btn-ghost text-sm !text-amber2" onClick={() => engine.injectFault(d.id)}>
                جرّب: عطل الجهاز وشاهد ماذا يحدث
              </button>
            )}
          </div>
          <p className="text-[11px] text-mist-faint mt-2.5 leading-relaxed">
            جرّب الأزرار أعلاه ثم راقب قسم "حركة BACnet" في غرفة العمليات — سترى الرسالة الحقيقية
            التي سافرت من نظام الإدارة إلى هذا الجهاز.
          </p>
        </div>
      )}
    </div>
  );
}

function RoomView({ room, onBack }: { room: Room; onBack: () => void }) {
  useEngineTick();
  const devices = engine.devices.filter((d) => d.roomId === room.id);
  const lightsOn = devices.filter((d) => d.kind === 'light' && d.on).length;
  const avgTemp =
    devices.filter((d) => d.kind === 'temp_sensor').reduce((s, d) => s + d.value, 0) /
    Math.max(1, devices.filter((d) => d.kind === 'temp_sensor').length);

  return (
    <div className="animate-fade-up">
      <button className="btn-ghost text-sm mb-4" onClick={onBack}>
        <ArrowLeft className="h-4 w-4 rotate-180" />
        رجوع لقائمة الغرف
      </button>

      {/* Real room photo */}
      <div className="relative rounded-2xl overflow-hidden border border-ink-600/60 mb-5">
        <img src={roomImage(room.type)} alt={room.name} className="w-full h-56 md:h-72 object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 p-5">
          <p className="text-2xl font-bold text-mist">{room.name}</p>
          <p className="text-xs text-mist-faint font-display mt-0.5" dir="ltr">{room.nameEn}</p>
        </div>
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="chip bg-ink-950/70 backdrop-blur-md text-mist border border-ink-600/60 text-[11px]">
            <Users className="h-3 w-3 text-emerald-soft" />
            {room.occupancy} شخصاً الآن
          </span>
          <span className="chip bg-ink-950/70 backdrop-blur-md text-mist border border-ink-600/60 text-[11px]">
            <Lightbulb className="h-3 w-3 text-amber2" />
            {lightsOn > 0 ? 'الإضاءة مُشغّلة' : 'الإضاءة مطفأة'}
          </span>
        </div>
      </div>

      {/* Live room summary in plain Arabic */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="glass-panel p-3.5 text-center">
          <Thermometer className="h-4 w-4 text-sky2 mx-auto mb-1.5" />
          <p className="stat-num text-lg font-bold text-mist">{Number.isFinite(avgTemp) ? avgTemp.toFixed(1) : '—'}°</p>
          <p className="text-[10px] text-mist-faint">درجة الحرارة الآن</p>
        </div>
        <div className="glass-panel p-3.5 text-center">
          <Zap className="h-4 w-4 text-amber2 mx-auto mb-1.5" />
          <p className="stat-num text-lg font-bold text-mist">{devices.length}</p>
          <p className="text-[10px] text-mist-faint">جهازاً ذكياً في الغرفة</p>
        </div>
        <div className="glass-panel p-3.5 text-center">
          <Gauge className="h-4 w-4 text-emerald-soft mx-auto mb-1.5" />
          <p className="stat-num text-lg font-bold text-mist">
            {devices.filter((d) => d.status === 'online').length}/{devices.length}
          </p>
          <p className="text-[10px] text-mist-faint">أجهزة تعمل بشكل سليم</p>
        </div>
      </div>

      <p className="text-sm font-bold text-mist mb-1.5 flex items-center gap-2">
        <DoorOpen className="h-4 w-4 text-emerald-soft" />
        أجهزة هذه الغرفة — انقر أي جهاز لتفهمه
      </p>
      <p className="text-xs text-mist-faint mb-4">
        كل جهاز في هذه القائمة موجود فعلاً في هذا النوع من الغرف، ويرسل بياناته لحظياً لنظام إدارة
        المبنى.
      </p>
      <div className="space-y-2.5">
        {devices.map((d) => (
          <DeviceRow key={d.id} d={d} />
        ))}
      </div>
    </div>
  );
}

export default function BuildingWalkthrough() {
  const [floorId, setFloorId] = useState('G');
  const [room, setRoom] = useState<Room | null>(null);
  useEngineTick();
  const stats = engine.stats();

  const floorRooms = ROOMS.filter((r) => r.floor === floorId);

  return (
    <section id="walkthrough" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-emerald-soft text-sm font-medium mb-1" dir="ltr">ENTER THE BUILDING</p>
          <h2 className="section-title !text-2xl md:!text-3xl">ادخل المبنى وشاهد كل شيء بعينيك</h2>
          <p className="text-mist-dim mt-2 max-w-2xl mx-auto leading-relaxed">
            اختر الطابق، ثم ادخل أي غرفة: سترى صورتها الحقيقية، وأجهزتها الفعلية، وشرح عربي بسيط
            لكل جهاز — ماذا يفعل، ولماذا يوجد، وجرّبه بنفسك بضغطة زر.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* Floor & room picker */}
          <div className="glass-panel p-5">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-4 w-4 text-emerald-soft" />
              <p className="font-bold text-mist">اختر الطابق</p>
            </div>
            <div className="space-y-2 mb-6">
              {FLOORS.map((f, i) => (
                <button
                  key={f.id}
                  onClick={() => { setFloorId(f.id); setRoom(null); }}
                  className={`w-full text-right rounded-xl border px-4 py-3 transition-all ${
                    floorId === f.id
                      ? 'border-emerald/60 bg-emerald/10 text-emerald-soft'
                      : 'border-ink-600/60 bg-ink-900/50 text-mist-dim hover:border-emerald/30'
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className="text-sm font-bold">{f.name}</span>
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] text-mist-faint block mt-0.5">
                    {ROOMS.filter((r) => r.floor === f.id).length} غرفة · المستوى {i}
                  </span>
                </button>
              ))}
            </div>

            <p className="font-bold text-mist mb-3 text-sm">غرف هذا الطابق</p>
            <div className="space-y-2">
              {floorRooms.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRoom(r)}
                  className={`w-full rounded-xl overflow-hidden border text-right transition-all hover:-translate-y-0.5 ${
                    room?.id === r.id ? 'border-emerald/60' : 'border-ink-600/60 hover:border-emerald/40'
                  }`}
                >
                  <div className="relative h-20">
                    <img src={roomImage(r.type)} alt={r.name} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-ink-950/40" />
                    <span className="absolute bottom-2 right-3 text-sm font-bold text-mist drop-shadow">{r.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Room detail */}
          <div className="lg:col-span-2 glass-panel p-5">
            {room ? (
              <RoomView room={room} onBack={() => setRoom(null)} />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 text-mist-faint">
                <DoorOpen className="h-10 w-10 mb-4 opacity-40" />
                <p className="text-mist font-bold mb-1">اختر غرفة من القائمة لتدخل إليها</p>
                <p className="text-sm">ستفتح لك صورتها الحقيقية وجميع أجهزتها بالشرح المبسط</p>
                <div className="mt-6 flex items-center gap-6 text-xs">
                  <span className="flex items-center gap-1.5">
                    <Wind className="h-3.5 w-3.5 text-sky2" /> {stats.onlineDevices} جهازاً يعمل الآن
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-amber2" /> {stats.totalKw} كيلوواط
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// full-screen room modal variant for hall display
export function RoomModal({ room, onClose }: { room: Room; onClose: () => void }) {
  const [view, setView] = useState<Room | null>(room);
  useEngineTick();
  return (
    <div className="fixed inset-0 z-[100] bg-ink-950/90 backdrop-blur-xl flex items-center justify-center p-4" onClick={onClose}>
      <div className="glass-panel max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <p className="font-bold text-mist">استعراض الغرفة</p>
          <button onClick={onClose} className="btn-ghost !p-2" aria-label="إغلاق">
            <X className="h-4 w-4" />
          </button>
        </div>
        {view && <RoomView room={view} onBack={onClose} />}
      </div>
    </div>
  );
}
