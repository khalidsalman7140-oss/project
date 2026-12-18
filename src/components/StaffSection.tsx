import { useState } from 'react';
import { UserRound, Users } from 'lucide-react';
import StaffDirectory, { StaffProfileModal } from '@/components/StaffDirectory';
import { type StaffMember } from '@/core/staff';

export default function StaffSection() {
  const [profile, setProfile] = useState<StaffMember | null>(null);

  return (
    <section id="staff" className="py-16 lg:py-24 relative bg-ink-850/40 border-t border-ink-600/40">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-emerald-soft text-sm font-medium mb-1 flex items-center justify-center gap-2" dir="ltr">
            <Users className="h-4 w-4" /> MEET THE TEAM
          </p>
          <h2 className="section-title !text-2xl md:!text-3xl flex items-center justify-center gap-2">
            <UserRound className="h-6 w-6 text-emerald-soft" />
            فريق العمل داخل المبنى — ناس حقيقيون بوظائف حقيقية
          </h2>
          <p className="text-mist-dim mt-2 max-w-2xl mx-auto leading-relaxed">
            المبنى الذكي لا يشغله البرنامج وحده، بل يشغله فريق من المهندسين. هؤلاء زملاؤك داخل برج
            أفق: انقر أي شخص لترى شكله داخل المجسم ثلاثي الأبعاد في غرفته، واقرأ ملفه الكامل: ماذا
            يدرس، ماذا يعمل، وما المشكلة التي يحلها اليوم.
          </p>
        </div>
        <StaffDirectory onOpenProfile={setProfile} />
      </div>
      {profile && <StaffProfileModal member={profile} onClose={() => setProfile(null)} />}
    </section>
  );
}
