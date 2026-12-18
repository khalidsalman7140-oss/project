import { useState } from 'react';
import {
  Briefcase,
  Building2,
  Cpu,
  DoorOpen,
  GraduationCap,
  Lightbulb,
  MapPin,
  Sparkles,
  User,
  Users,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { STAFF, type StaffMember } from '@/core/staff';
import { roomById } from '@/core/building';
import { useEngineTick } from '@/core/useEngine';

// Staff icons per role
const ROLE_ICON: Record<string, typeof Cpu> = {
  bms: Cpu,
  network: Zap,
  research: Sparkles,
  energy: Lightbulb,
  security: Users,
  operations: Wrench,
};

export function StaffProfileCard({ member }: { member: StaffMember }) {
  const Icon = ROLE_ICON[member.jobId] ?? User;
  const room = roomById(member.roomId);
  return (
    <div className="animate-fade-up space-y-4">
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald/15 border border-emerald/30 shrink-0">
          <Icon className="h-7 w-7 text-emerald-soft" />
        </span>
        <div>
          <p className="text-lg font-bold text-mist">{member.name}</p>
          <p className="text-sm text-emerald-soft">{member.job}</p>
          <p className="text-[11px] text-mist-faint font-display mt-0.5" dir="ltr">{member.nameEn}</p>
        </div>
      </div>

      <div className="grid gap-3">
        <div className="rounded-xl border border-ink-600/50 bg-ink-900/50 p-3.5">
          <p className="text-xs font-bold text-sky2 mb-1.5 flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5" /> المؤهل العلمي
          </p>
          <p className="text-xs text-mist-dim leading-relaxed">{member.degree}</p>
        </div>

        <div className="rounded-xl border border-ink-600/50 bg-ink-900/50 p-3.5">
          <p className="text-xs font-bold text-emerald-soft mb-1.5 flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5" /> ماذا يعمل هذا الشخص في المبنى؟
          </p>
          <p className="text-xs text-mist-dim leading-loose">{member.duty}</p>
        </div>

        <div className="rounded-xl border border-ink-600/50 bg-ink-900/50 p-3.5">
          <p className="text-xs font-bold text-amber2 mb-1.5 flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> مهمة اليوم — في {room?.name}
          </p>
          <p className="text-xs text-mist-dim leading-loose">{member.taskToday}</p>
        </div>

        <div className="rounded-xl border border-emerald/25 bg-emerald/5 p-3.5">
          <p className="text-xs font-bold text-emerald-soft mb-1.5 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" /> مشكلة حقيقية واجهتها وكيف حلها إنترنت الأشياء
          </p>
          <p className="text-xs text-mist-dim leading-loose">{member.problem}</p>
        </div>

        <div>
          <p className="text-xs font-bold text-mist mb-2">التخصصات الدقيقة</p>
          <div className="flex flex-wrap gap-2">
            {member.expertise.map((e) => (
              <span key={e} className="chip bg-ink-700/70 border border-ink-600/60 text-mist-dim text-[11px]">
                {e}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface Props {
  onOpenProfile: (m: StaffMember) => void;
}

export default function StaffDirectory({ onOpenProfile }: Props) {
  useEngineTick();
  const [floorFilter, setFloorFilter] = useState<string>('all');
  const shown = floorFilter === 'all' ? STAFF : STAFF.filter((s) => s.floor === floorFilter);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <p className="font-bold text-mist text-sm flex items-center gap-2">
          <Users className="h-4 w-4 text-emerald-soft" />
          فريق الشركة ({shown.length} خبراء) — انقر أي موظف لعرض ملفه الكامل
        </p>
        <div className="flex gap-1.5">
          <button
            onClick={() => setFloorFilter('all')}
            className={`chip text-[10px] ${floorFilter === 'all' ? 'bg-emerald/20 text-emerald-soft' : 'bg-ink-700 text-mist-dim'}`}
          >
            الكل
          </button>
          {[
            { id: 'G', label: 'الأرضي' },
            { id: 'L1', label: 'الأول' },
            { id: 'L2', label: 'الثاني' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFloorFilter(f.id)}
              className={`chip text-[10px] ${floorFilter === f.id ? 'bg-emerald/20 text-emerald-soft' : 'bg-ink-700 text-mist-dim'}`}
            >
              طابق {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {shown.map((m) => {
          const Icon = ROLE_ICON[m.jobId] ?? User;
          const room = roomById(m.roomId);
          return (
            <button
              key={m.id}
              onClick={() => onOpenProfile(m)}
              className="text-right rounded-2xl border border-ink-600/60 bg-ink-900/50 p-4 transition-all hover:-translate-y-0.5 hover:border-emerald/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 border border-emerald/25 shrink-0">
                  <Icon className="h-5 w-5 text-emerald-soft" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-mist truncate">{m.name}</p>
                  <p className="text-[11px] text-emerald-soft truncate">{m.job}</p>
                  <p className="text-[10px] text-mist-faint mt-0.5 flex items-center gap-1">
                    <Building2 className="h-3 w-3" />
                    {room?.name}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-mist-faint mt-2.5 line-clamp-2 leading-relaxed">{m.taskToday}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function StaffProfileModal({ member, onClose }: { member: StaffMember; onClose: () => void }) {
  const room = roomById(member.roomId);
  return (
    <div className="fixed inset-0 z-[100] bg-ink-950/90 backdrop-blur-xl flex items-center justify-center p-4" onClick={onClose}>
      <div className="glass-panel max-w-xl w-full max-h-[85vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <p className="font-bold text-mist flex items-center gap-2">
            <DoorOpen className="h-4 w-4 text-emerald-soft" />
            {room?.name}
          </p>
          <button onClick={onClose} className="btn-ghost !p-2" aria-label="إغلاق">
            <X className="h-4 w-4" />
          </button>
        </div>
        <StaffProfileCard member={member} />
      </div>
    </div>
  );
}
