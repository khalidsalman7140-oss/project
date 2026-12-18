import { createClient } from '@supabase/supabase-js';

// ─────────────────────────────────────────────────────────────
// Cloud sync for classroom sessions: students on their phones
// write to Supabase; the instructor dashboard subscribes to
// realtime changes so everything appears live on the big screen.
// ─────────────────────────────────────────────────────────────

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
);

export interface CloudStudent {
  id: string;
  session_code: string;
  name: string;
  points: number;
  joined_at: string;
  last_seen: string;
}

export interface CloudAction {
  id: string;
  session_code: string;
  student_name: string;
  action: string;
  detail: string;
  points: number;
  created_at: string;
}

export const cloud = {
  client: supabase,

  async join(sessionCode: string, name: string): Promise<CloudStudent | null> {
    const { data, error } = await supabase
      .from('session_students')
      .insert({ session_code: sessionCode, name })
      .select()
      .maybeSingle();
    if (error) return null;
    return data;
  },

  async sendAction(
    sessionCode: string,
    studentName: string,
    action: string,
    detail = '',
    points = 5,
  ): Promise<void> {
    await supabase.from('session_actions').insert({
      session_code: sessionCode,
      student_name: studentName,
      action,
      detail,
      points,
    });
  },

  async bumpPoints(studentId: string, delta: number): Promise<void> {
    const { data } = await supabase
      .from('session_students')
      .select('points')
      .eq('id', studentId)
      .maybeSingle();
    const current = data?.points ?? 0;
    await supabase
      .from('session_students')
      .update({ points: Math.max(0, current + delta), last_seen: new Date().toISOString() })
      .eq('id', studentId);
  },

  async fetchStudents(sessionCode: string): Promise<CloudStudent[]> {
    const { data } = await supabase
      .from('session_students')
      .select('*')
      .eq('session_code', sessionCode)
      .order('points', { ascending: false });
    return data ?? [];
  },

  async fetchActions(sessionCode: string): Promise<CloudAction[]> {
    const { data } = await supabase
      .from('session_actions')
      .select('*')
      .eq('session_code', sessionCode)
      .order('created_at', { ascending: false })
      .limit(50);
    return data ?? [];
  },

  subscribeStudents(sessionCode: string, onChange: () => void) {
    return supabase
      .channel(`students-${sessionCode}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'session_students', filter: `session_code=eq.${sessionCode}` },
        onChange,
      )
      .subscribe();
  },

  subscribeActions(sessionCode: string, onChange: () => void) {
    return supabase
      .channel(`actions-${sessionCode}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'session_actions', filter: `session_code=eq.${sessionCode}` },
        onChange,
      )
      .subscribe();
  },
};
