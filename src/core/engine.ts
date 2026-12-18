import type {
  Alarm,
  BacnetPacket,
  Device,
  SessionState,
  StudentAction,
  SystemEvent,
} from './types';
import { createDevices, ROOMS } from './building';
import { BacnetLayer, drift } from './bacnet';

const MAX_PACKETS = 120;
const MAX_EVENTS = 80;
const MAX_HISTORY = 60;

export interface BuildingStats {
  totalKw: number;
  avgTemp: number;
  avgCo2: number;
  onlineDevices: number;
  faultDevices: number;
  totalDevices: number;
  health: number;
  lightsOn: number;
  activeAlarms: number;
  hvacLoad: number;
}

type Listener = () => void;

export class SimulationEngine {
  devices: Device[] = [];
  packets: BacnetPacket[] = [];
  events: SystemEvent[] = [];
  alarms: Alarm[] = [];
  session: SessionState = {
    code: 'OFUQ-01',
    createdAt: Date.now(),
    students: [],
    actions: [],
    challengeActive: false,
    challengeTargetId: null,
  };
  fireMode = false;

  private bacnet: BacnetLayer;
  private listeners = new Set<Listener>();
  private timer: number | null = null;
  private tickCount = 0;

  constructor() {
    this.devices = createDevices();
    this.bacnet = new BacnetLayer({
      onPacket: (p) => {
        this.packets.unshift(p);
        if (this.packets.length > MAX_PACKETS) this.packets.pop();
      },
      onEvent: (e) => {
        this.events.unshift(e);
        if (this.events.length > MAX_EVENTS) this.events.pop();
      },
      onAlarm: (a) => {
        this.alarms.unshift(a);
        this.bacnet.log('error', a.roomName, a.message);
      },
    });
  }

  start() {
    if (this.timer !== null) return;
    this.bacnet.discover(this.devices.slice(0, 24));
    this.timer = window.setInterval(() => this.tick(), 1500);
  }

  stop() {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  private tick() {
    this.tickCount++;
    for (const d of this.devices) this.advanceDevice(d);
    this.controlLoop();
    this.notify();
  }

  private advanceDevice(d: Device) {
    if (d.status === 'offline') return;
    const room = ROOMS.find((r) => r.id === d.roomId);
    const occ = room ? room.occupancy : 0;

    switch (d.kind) {
      case 'temp_sensor': {
        const vav = this.devices.find((x) => x.kind === 'vav' && x.roomId === d.roomId);
        const cooling = vav && vav.on ? (vav.setpoint ?? 23) : 30;
        const heat = 20 + occ * 0.15 + (this.fireMode && d.floor === 'G' ? 14 : 0);
        d.value = Math.min(45, Math.max(15, drift(d.value, (cooling + heat) / 2, 0.12)));
        break;
      }
      case 'humidity_sensor':
        d.value = Math.min(85, Math.max(20, drift(d.value, 40 + occ * 0.6, 0.08)));
        break;
      case 'co2_sensor':
        d.value = Math.min(2400, Math.max(400, drift(d.value, 420 + occ * 22, 0.1)));
        break;
      case 'motion_sensor': {
        const target = Math.random() < (occ > 0 ? 0.4 : 0.05) ? 1 : 0;
        if (target !== d.value) {
          d.value = target;
          d.on = target > 0.5;
          this.bacnet.covNotification(d);
        }
        break;
      }
      case 'smoke_sensor':
        d.value = this.fireMode ? d.value : 0;
        break;
      case 'power_meter': {
        const roomLights = this.devices.filter(
          (x) => x.kind === 'light' && x.roomId === d.roomId && x.on,
        ).length;
        const base = d.kw ?? 5;
        const load = 0.6 + roomLights * 0.15 + Math.random() * 0.15 + (this.fireMode ? 0.5 : 0);
        d.value = Math.round(base * load * 100) / 100;
        break;
      }
      case 'vav': {
        if (!d.on) break;
        const roomTemp = this.devices.find(
          (x) => x.kind === 'temp_sensor' && x.roomId === d.roomId,
        );
        if (roomTemp) {
          const err = roomTemp.value - (d.setpoint ?? 23);
          d.damper = Math.round(Math.min(100, Math.max(15, 50 + err * 18)));
        }
        break;
      }
      case 'elevator':
        if (Math.random() < 0.3) {
          d.value = Math.floor(Math.random() * 3);
          this.bacnet.covNotification(d);
        }
        break;
      default:
        break;
    }

    if (d.kind !== 'motion_sensor' && d.kind !== 'elevator') {
      d.history.push(Math.round(d.value * 100) / 100);
      if (d.history.length > MAX_HISTORY) d.history.shift();
    }

    if (d.kind === 'co2_sensor' && d.value > 1200 && this.tickCount % 8 === 0) {
      this.bacnet.alarm(d, 'co2', `تركيز CO₂ مرتفع: ${Math.round(d.value)} ppm`);
    }
    if (d.kind === 'temp_sensor' && d.value > 32 && this.tickCount % 8 === 0) {
      this.bacnet.alarm(d, 'overheat', `ارتفاع حرارة غير معتاد: ${d.value.toFixed(1)}°C`);
    }
  }

  private controlLoop() {
    for (const room of ROOMS) {
      const motion = this.devices.find((d) => d.kind === 'motion_sensor' && d.roomId === room.id);
      const light = this.devices.find((d) => d.kind === 'light' && d.roomId === room.id);
      if (motion && light && light.status === 'online') {
        const shouldOn = motion.value > 0.5 || room.occupancy > 0;
        if (shouldOn !== light.on && Math.random() < 0.25) {
          light.on = shouldOn;
          this.bacnet.writeProperty(light, shouldOn ? 1 : 0, 12);
        }
      }
    }
    if (this.tickCount % 3 === 0) {
      const pool = this.devices.filter((d) => d.status === 'online');
      const d = pool[Math.floor(Math.random() * pool.length)];
      if (d) this.bacnet.readProperty(d);
    }
  }

  setLight(deviceId: string, on: boolean): void {
    const d = this.devices.find((x) => x.id === deviceId && x.kind === 'light');
    if (!d || d.status === 'offline') return;
    d.on = on;
    this.bacnet.writeProperty(d, on ? 1 : 0, 10);
    this.bacnet.log('success', d.name, on ? 'تم تشغيل الإضاءة' : 'تم إطفاء الإضاءة');
    this.notify();
  }

  setSetpoint(deviceId: string, value: number): void {
    const d = this.devices.find((x) => x.id === deviceId && x.kind === 'vav');
    if (!d || d.status === 'offline') return;
    d.setpoint = Math.min(30, Math.max(16, value));
    this.bacnet.writeProperty(d, d.setpoint, 10);
    this.bacnet.log('info', d.name, `تم ضبط درجة الحرارة المطلوبة على ${d.setpoint}°C`);
    this.notify();
  }

  toggleVav(deviceId: string): void {
    const d = this.devices.find((x) => x.id === deviceId && x.kind === 'vav');
    if (!d || d.status === 'offline') return;
    d.on = !d.on;
    this.bacnet.writeProperty(d, d.on ? 1 : 0, 8);
    this.bacnet.log(d.on ? 'success' : 'warning', d.name, d.on ? 'تم تشغيل وحدة التكييف' : 'تم إيقاف وحدة التكييف');
    this.notify();
  }

  injectFault(deviceId: string): void {
    const d = this.devices.find((x) => x.id === deviceId);
    if (!d) return;
    d.status = 'fault';
    this.bacnet.writeProperty(d, 0, 5);
    this.bacnet.alarm(d, 'device_fault', `عطل في الجهاز: ${d.name}`);
    this.notify();
  }

  repairDevice(deviceId: string): void {
    const d = this.devices.find((x) => x.id === deviceId);
    if (!d) return;
    d.status = 'online';
    this.bacnet.log('success', d.name, 'تم إصلاح الجهاز وإعادته للعمل');
    this.notify();
  }

  toggleOffline(deviceId: string): void {
    const d = this.devices.find((x) => x.id === deviceId);
    if (!d) return;
    d.status = d.status === 'offline' ? 'online' : 'offline';
    this.bacnet.log(
      d.status === 'offline' ? 'warning' : 'success',
      d.name,
      d.status === 'offline' ? 'فُقد الاتصال بالجهاز' : 'استؤنف الاتصال بالجهاز',
    );
    this.notify();
  }

  simulateSmoke(roomId: string): void {
    const smoke = this.devices.find((d) => d.kind === 'smoke_sensor' && d.roomId === roomId);
    if (!smoke) return;
    smoke.value = 1;
    smoke.on = true;
    this.bacnet.alarm(smoke, 'smoke', '⚠ كشف دخان! تفعيل بروتوكول الطوارئ');
    this.fireMode = true;
    const facp = this.devices.find((d) => d.kind === 'fire_alarm');
    if (facp) {
      facp.value = 1;
      facp.on = true;
      this.bacnet.alarm(facp, 'smoke', 'لوحة إنذار الحريق: إطلاق صفارة الإخلاء');
    }
    for (const l of this.devices) {
      if (l.kind === 'light' && l.status === 'online') {
        l.on = true;
        this.bacnet.writeProperty(l, 1, 1);
      }
    }
    this.bacnet.log('error', 'نظام الحريق', 'وضع الطوارئ مفعّل — إخلاء الطابق الأرضي');
    this.notify();
  }

  resetFire(): void {
    this.fireMode = false;
    for (const d of this.devices) {
      if ((d.kind === 'smoke_sensor' || d.kind === 'fire_alarm') && d.status !== 'offline') {
        d.value = 0;
        d.on = false;
      }
    }
    this.bacnet.log('success', 'نظام الحريق', 'تمت إعادة النظام لوضع التشغيل الطبيعي');
    this.notify();
  }

  stats(): BuildingStats {
    const online = this.devices.filter((d) => d.status === 'online');
    const faults = this.devices.filter((d) => d.status === 'fault');
    const temps = online.filter((d) => d.kind === 'temp_sensor');
    const co2 = online.filter((d) => d.kind === 'co2_sensor');
    const totalKw = online.filter((d) => d.kind === 'power_meter').reduce((s, d) => s + d.value, 0);
    const lightsOn = this.devices.filter((d) => d.kind === 'light' && d.on).length;
    const hvacOn = this.devices.filter((d) => d.kind === 'vav' && d.on);
    const health = Math.max(
      0,
      Math.round(
        100 - faults.length * 6 - this.alarms.filter((a) => a.active).length * 8 - (this.fireMode ? 40 : 0),
      ),
    );
    return {
      totalKw: Math.round(totalKw * 10) / 10,
      avgTemp: temps.length ? Math.round((temps.reduce((s, d) => s + d.value, 0) / temps.length) * 10) / 10 : 0,
      avgCo2: co2.length ? Math.round(co2.reduce((s, d) => s + d.value, 0) / co2.length) : 0,
      onlineDevices: online.length,
      faultDevices: faults.length,
      totalDevices: this.devices.length,
      health,
      lightsOn,
      activeAlarms: this.alarms.filter((a) => a.active).length,
      hvacLoad: hvacOn.length
        ? Math.round(hvacOn.reduce((s, d) => s + (d.damper ?? 50), 0) / hvacOn.length)
        : 0,
    };
  }

  joinStudent(name: string): string {
    const student = {
      id: `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      joinedAt: Date.now(),
      points: 0,
      lastSeen: Date.now(),
    };
    this.session.students.push(student);
    this.bacnet.log('success', 'جلسة تفاعلية', `انضم الطالب/ ${name} إلى الجلسة`);
    this.notify();
    return student.id;
  }

  addStudentAction(studentId: string, action: string, detail: string, points = 5): void {
    const s = this.session.students.find((x) => x.id === studentId);
    if (!s) return;
    s.points = Math.max(0, s.points + points);
    s.lastSeen = Date.now();
    const a: StudentAction = {
      id: Date.now() + Math.random(),
      ts: Date.now(),
      studentName: s.name,
      action,
      detail,
      points,
    };
    this.session.actions.unshift(a);
    if (this.session.actions.length > 60) this.session.actions.pop();
    this.notify();
  }

  startChallenge(): void {
    const candidates = this.devices.filter(
      (d) => d.status === 'online' && (d.kind === 'temp_sensor' || d.kind === 'vav' || d.kind === 'light' || d.kind === 'co2_sensor'),
    );
    const target = candidates[Math.floor(Math.random() * candidates.length)];
    this.session.challengeActive = true;
    this.session.challengeTargetId = target ? target.id : null;
    if (target) {
      target.status = 'fault';
      this.bacnet.alarm(target, 'device_fault', `🎯 تحدي جديد: عطل خفي في ${target.name}`);
    }
    this.bacnet.log('warning', 'مسابقة اصطياد الأعطال', 'بدأ تحدٍ جديد — عطل خفي في انتظار الاكتشاف');
    this.notify();
  }

  endChallenge(winnerId: string | null): void {
    this.session.challengeActive = false;
    if (winnerId && this.session.challengeTargetId) {
      const d = this.devices.find((x) => x.id === this.session.challengeTargetId);
      if (d) d.status = 'online';
      const s = this.session.students.find((x) => x.id === winnerId);
      if (s) {
        s.points += 25;
        this.bacnet.log('success', 'مسابقة اصطياد الأعطال', `🏆 ${s.name} اكتشف العطل أولاً (+25 نقطة)`);
      }
    }
    this.session.challengeTargetId = null;
    this.notify();
  }
}

export const engine = new SimulationEngine();
