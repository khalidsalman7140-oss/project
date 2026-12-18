import type { Building, Device, FloorId, Room } from './types';

export const FLOORS: { id: FloorId; name: string; nameEn: string; level: number }[] = [
  { id: 'G', name: 'الطابق الأرضي', nameEn: 'Ground Floor', level: 0 },
  { id: 'L1', name: 'الطابق الأول', nameEn: 'First Floor', level: 1 },
  { id: 'L2', name: 'الطابق الثاني', nameEn: 'Second Floor', level: 2 },
];

export const ROOMS: Room[] = [
  // ── Ground ──
  { id: 'G-lobby', floor: 'G', type: 'lobby', name: 'الردهة الرئيسية', nameEn: 'Main Lobby', x: -8, z: -6, w: 7, d: 5, occupancy: 14, capacity: 30 },
  { id: 'G-recep', floor: 'G', type: 'reception', name: 'الاستقبال', nameEn: 'Reception', x: 1, z: -6, w: 5, d: 4, occupancy: 3, capacity: 6 },
  { id: 'G-bms', floor: 'G', type: 'bms', name: 'غرفة تحكم BMS', nameEn: 'BMS Control Room', x: 7, z: -6, w: 5, d: 4, occupancy: 2, capacity: 4 },
  { id: 'G-dc', floor: 'G', type: 'datacenter', name: 'مركز البيانات', nameEn: 'Data Center', x: 7, z: 1, w: 5, d: 5, occupancy: 0, capacity: 0 },
  { id: 'G-cafe', floor: 'G', type: 'cafe', name: 'المقهى', nameEn: 'Café', x: -8, z: 1, w: 6, d: 5, occupancy: 9, capacity: 24 },
  { id: 'G-corr', floor: 'G', type: 'corridor', name: 'الممر الأرضي', nameEn: 'Ground Corridor', x: -1, z: 0, w: 6, d: 2, occupancy: 4, capacity: 12 },
  // ── First ──
  { id: 'L1-officeA', floor: 'L1', type: 'open_office', name: 'المكاتب المفتوحة أ', nameEn: 'Open Office A', x: -8, z: -6, w: 7, d: 5, occupancy: 12, capacity: 16 },
  { id: 'L1-officeB', floor: 'L1', type: 'open_office', name: 'المكاتب المفتوحة ب', nameEn: 'Open Office B', x: 1, z: -6, w: 5, d: 4, occupancy: 8, capacity: 12 },
  { id: 'L1-meet', floor: 'L1', type: 'meeting', name: 'قاعة الاجتماعات', nameEn: 'Meeting Hall', x: 7, z: -6, w: 5, d: 4, occupancy: 6, capacity: 14 },
  { id: 'L1-lab', floor: 'L1', type: 'iot_lab', name: 'مختبر إنترنت الأشياء', nameEn: 'IoT Lab', x: 7, z: 1, w: 5, d: 5, occupancy: 5, capacity: 10 },
  { id: 'L1-corr', floor: 'L1', type: 'corridor', name: 'ممر الطابق الأول', nameEn: 'First Corridor', x: -1, z: 0, w: 6, d: 2, occupancy: 3, capacity: 10 },
  { id: 'L1-lounge', floor: 'L1', type: 'cafe', name: 'منطقة الجلوس', nameEn: 'Lounge', x: -8, z: 1, w: 6, d: 5, occupancy: 4, capacity: 10 },
  // ── Second ──
  { id: 'L2-exec', floor: 'L2', type: 'executive', name: 'المكاتب التنفيذية', nameEn: 'Executive Offices', x: -8, z: -6, w: 7, d: 5, occupancy: 3, capacity: 6 },
  { id: 'L2-server', floor: 'L2', type: 'server', name: 'غرفة الخوادم', nameEn: 'Server Room', x: 1, z: -6, w: 5, d: 4, occupancy: 0, capacity: 0 },
  { id: 'L2-elec', floor: 'L2', type: 'electrical', name: 'غرفة الكهرباء والمصعد', nameEn: 'Electrical & Elevator Room', x: 7, z: -6, w: 5, d: 4, occupancy: 0, capacity: 0 },
  { id: 'L2-corr', floor: 'L2', type: 'corridor', name: 'ممر الطابق الثاني', nameEn: 'Second Corridor', x: -1, z: 0, w: 6, d: 2, occupancy: 1, capacity: 8 },
  { id: 'L2-library', floor: 'L2', type: 'open_office', name: 'المكتبة الهندسية', nameEn: 'Engineering Library', x: -8, z: 1, w: 6, d: 5, occupancy: 2, capacity: 8 },
];

const DEVICE_SEEDS: {
  kind: Device['kind'];
  roomId: string;
  name: string;
  nameEn: string;
  unit: string;
  base: number;
}[] = [
  // Ground
  { kind: 'temp_sensor', roomId: 'G-lobby', name: 'مستشعر حرارة الردهة', nameEn: 'Temp AI-1', unit: '°C', base: 23.5 },
  { kind: 'humidity_sensor', roomId: 'G-lobby', name: 'مستشعر رطوبة الردهة', nameEn: 'Hum AI-1', unit: '%', base: 42 },
  { kind: 'co2_sensor', roomId: 'G-lobby', name: 'مستشعر CO₂ الردهة', nameEn: 'CO2 AI-1', unit: 'ppm', base: 480 },
  { kind: 'motion_sensor', roomId: 'G-lobby', name: 'مستشعر حركة الردهة', nameEn: 'Motion BI-1', unit: '', base: 0 },
  { kind: 'light', roomId: 'G-lobby', name: 'إضاءة الردهة', nameEn: 'Light BO-1', unit: '', base: 1 },
  { kind: 'vav', roomId: 'G-lobby', name: 'وحدة تكييف الردهة', nameEn: 'VAV-101', unit: '°C', base: 23 },
  { kind: 'power_meter', roomId: 'G-lobby', name: 'عداد طاقة الردهة', nameEn: 'Power AV-1', unit: 'kW', base: 4.2 },
  { kind: 'temp_sensor', roomId: 'G-recep', name: 'مستشعر حرارة الاستقبال', nameEn: 'Temp AI-2', unit: '°C', base: 22.8 },
  { kind: 'light', roomId: 'G-recep', name: 'إضاءة الاستقبال', nameEn: 'Light BO-2', unit: '', base: 1 },
  { kind: 'vav', roomId: 'G-recep', name: 'وحدة تكييف الاستقبال', nameEn: 'VAV-102', unit: '°C', base: 22 },
  { kind: 'camera', roomId: 'G-recep', name: 'كاميرا الاستقبال', nameEn: 'CAM-01', unit: '', base: 1 },
  { kind: 'temp_sensor', roomId: 'G-bms', name: 'مستشعر حرارة غرفة التحكم', nameEn: 'Temp AI-3', unit: '°C', base: 21.5 },
  { kind: 'light', roomId: 'G-bms', name: 'إضاءة غرفة التحكم', nameEn: 'Light BO-3', unit: '', base: 1 },
  { kind: 'vav', roomId: 'G-bms', name: 'وحدة تكييف غرفة التحكم', nameEn: 'VAV-103', unit: '°C', base: 21 },
  { kind: 'power_meter', roomId: 'G-bms', name: 'عداد طاقة غرفة التحكم', nameEn: 'Power AV-2', unit: 'kW', base: 2.8 },
  { kind: 'temp_sensor', roomId: 'G-dc', name: 'مستشعر حرارة مركز البيانات', nameEn: 'Temp AI-4', unit: '°C', base: 19.2 },
  { kind: 'humidity_sensor', roomId: 'G-dc', name: 'مستشعر رطوبة مركز البيانات', nameEn: 'Hum AI-2', unit: '%', base: 45 },
  { kind: 'smoke_sensor', roomId: 'G-dc', name: 'كاشف دخان مركز البيانات', nameEn: 'Smoke BI-1', unit: '', base: 0 },
  { kind: 'light', roomId: 'G-dc', name: 'إضاءة مركز البيانات', nameEn: 'Light BO-4', unit: '', base: 0 },
  { kind: 'vav', roomId: 'G-dc', name: 'تكييف الدقة العالية CRAC', nameEn: 'CRAC-201', unit: '°C', base: 19 },
  { kind: 'power_meter', roomId: 'G-dc', name: 'عداد طاقة مركز البيانات', nameEn: 'Power AV-3', unit: 'kW', base: 18.5 },
  { kind: 'temp_sensor', roomId: 'G-cafe', name: 'مستشعر حرارة المقهى', nameEn: 'Temp AI-5', unit: '°C', base: 23.8 },
  { kind: 'co2_sensor', roomId: 'G-cafe', name: 'مستشعر CO₂ المقهى', nameEn: 'CO2 AI-2', unit: 'ppm', base: 520 },
  { kind: 'light', roomId: 'G-cafe', name: 'إضاءة المقهى', nameEn: 'Light BO-5', unit: '', base: 1 },
  { kind: 'vav', roomId: 'G-cafe', name: 'وحدة تكييف المقهى', nameEn: 'VAV-104', unit: '°C', base: 23 },
  { kind: 'power_meter', roomId: 'G-cafe', name: 'عداد طاقة المقهى', nameEn: 'Power AV-4', unit: 'kW', base: 6.4 },
  { kind: 'motion_sensor', roomId: 'G-corr', name: 'مستشعر حركة الممر', nameEn: 'Motion BI-2', unit: '', base: 0 },
  { kind: 'light', roomId: 'G-corr', name: 'إضاءة الممر', nameEn: 'Light BO-6', unit: '', base: 1 },
  { kind: 'camera', roomId: 'G-corr', name: 'كاميرا الممر', nameEn: 'CAM-02', unit: '', base: 1 },
  // First
  { kind: 'temp_sensor', roomId: 'L1-officeA', name: 'مستشعر حرارة المكاتب أ', nameEn: 'Temp AI-6', unit: '°C', base: 23.1 },
  { kind: 'co2_sensor', roomId: 'L1-officeA', name: 'مستشعر CO₂ المكاتب أ', nameEn: 'CO2 AI-3', unit: 'ppm', base: 610 },
  { kind: 'motion_sensor', roomId: 'L1-officeA', name: 'مستشعر حركة المكاتب أ', nameEn: 'Motion BI-3', unit: '', base: 1 },
  { kind: 'light', roomId: 'L1-officeA', name: 'إضاءة المكاتب أ', nameEn: 'Light BO-7', unit: '', base: 1 },
  { kind: 'vav', roomId: 'L1-officeA', name: 'وحدة تكييف المكاتب أ', nameEn: 'VAV-201', unit: '°C', base: 23 },
  { kind: 'power_meter', roomId: 'L1-officeA', name: 'عداد طاقة المكاتب أ', nameEn: 'Power AV-5', unit: 'kW', base: 7.8 },
  { kind: 'temp_sensor', roomId: 'L1-officeB', name: 'مستشعر حرارة المكاتب ب', nameEn: 'Temp AI-7', unit: '°C', base: 22.6 },
  { kind: 'light', roomId: 'L1-officeB', name: 'إضاءة المكاتب ب', nameEn: 'Light BO-8', unit: '', base: 1 },
  { kind: 'vav', roomId: 'L1-officeB', name: 'وحدة تكييف المكاتب ب', nameEn: 'VAV-202', unit: '°C', base: 22 },
  { kind: 'temp_sensor', roomId: 'L1-meet', name: 'مستشعر حرارة قاعة الاجتماعات', nameEn: 'Temp AI-8', unit: '°C', base: 23.4 },
  { kind: 'co2_sensor', roomId: 'L1-meet', name: 'مستشعر CO₂ قاعة الاجتماعات', nameEn: 'CO2 AI-4', unit: 'ppm', base: 590 },
  { kind: 'light', roomId: 'L1-meet', name: 'إضاءة قاعة الاجتماعات', nameEn: 'Light BO-9', unit: '', base: 1 },
  { kind: 'vav', roomId: 'L1-meet', name: 'وحدة تكييف قاعة الاجتماعات', nameEn: 'VAV-203', unit: '°C', base: 23 },
  { kind: 'camera', roomId: 'L1-meet', name: 'كاميرا قاعة الاجتماعات', nameEn: 'CAM-03', unit: '', base: 1 },
  { kind: 'temp_sensor', roomId: 'L1-lab', name: 'مستشعر حرارة المختبر', nameEn: 'Temp AI-9', unit: '°C', base: 22.9 },
  { kind: 'humidity_sensor', roomId: 'L1-lab', name: 'مستشعر رطوبة المختبر', nameEn: 'Hum AI-3', unit: '%', base: 40 },
  { kind: 'smoke_sensor', roomId: 'L1-lab', name: 'كاشف دخان المختبر', nameEn: 'Smoke BI-2', unit: '', base: 0 },
  { kind: 'light', roomId: 'L1-lab', name: 'إضاءة المختبر', nameEn: 'Light BO-10', unit: '', base: 1 },
  { kind: 'vav', roomId: 'L1-lab', name: 'وحدة تكييف المختبر', nameEn: 'VAV-204', unit: '°C', base: 22 },
  { kind: 'power_meter', roomId: 'L1-lab', name: 'عداد طاقة المختبر', nameEn: 'Power AV-6', unit: 'kW', base: 5.2 },
  { kind: 'motion_sensor', roomId: 'L1-corr', name: 'مستشعر حركة الممر الأول', nameEn: 'Motion BI-4', unit: '', base: 0 },
  { kind: 'light', roomId: 'L1-corr', name: 'إضاءة الممر الأول', nameEn: 'Light BO-11', unit: '', base: 0 },
  { kind: 'temp_sensor', roomId: 'L1-lounge', name: 'مستشعر حرارة منطقة الجلوس', nameEn: 'Temp AI-10', unit: '°C', base: 24.2 },
  { kind: 'light', roomId: 'L1-lounge', name: 'إضاءة منطقة الجلوس', nameEn: 'Light BO-12', unit: '', base: 1 },
  { kind: 'vav', roomId: 'L1-lounge', name: 'وحدة تكييف منطقة الجلوس', nameEn: 'VAV-205', unit: '°C', base: 24 },
  // Second
  { kind: 'temp_sensor', roomId: 'L2-exec', name: 'مستشعر حرارة المكاتب التنفيذية', nameEn: 'Temp AI-11', unit: '°C', base: 22.4 },
  { kind: 'co2_sensor', roomId: 'L2-exec', name: 'مستشعر CO₂ المكاتب التنفيذية', nameEn: 'CO2 AI-5', unit: 'ppm', base: 460 },
  { kind: 'light', roomId: 'L2-exec', name: 'إضاءة المكاتب التنفيذية', nameEn: 'Light BO-13', unit: '', base: 1 },
  { kind: 'vav', roomId: 'L2-exec', name: 'وحدة تكييف المكاتب التنفيذية', nameEn: 'VAV-301', unit: '°C', base: 22 },
  { kind: 'power_meter', roomId: 'L2-exec', name: 'عداد طاقة المكاتب التنفيذية', nameEn: 'Power AV-7', unit: 'kW', base: 3.6 },
  { kind: 'temp_sensor', roomId: 'L2-server', name: 'مستشعر حرارة الخوادم', nameEn: 'Temp AI-12', unit: '°C', base: 20.1 },
  { kind: 'humidity_sensor', roomId: 'L2-server', name: 'مستشعر رطوبة الخوادم', nameEn: 'Hum AI-4', unit: '%', base: 43 },
  { kind: 'smoke_sensor', roomId: 'L2-server', name: 'كاشف دخان الخوادم', nameEn: 'Smoke BI-3', unit: '', base: 0 },
  { kind: 'light', roomId: 'L2-server', name: 'إضاءة غرفة الخوادم', nameEn: 'Light BO-14', unit: '', base: 0 },
  { kind: 'vav', roomId: 'L2-server', name: 'تكييف الخوادم CRAC', nameEn: 'CRAC-301', unit: '°C', base: 20 },
  { kind: 'power_meter', roomId: 'L2-server', name: 'عداد طاقة الخوادم', nameEn: 'Power AV-8', unit: 'kW', base: 22.4 },
  { kind: 'temp_sensor', roomId: 'L2-elec', name: 'مستشعر حرارة غرفة الكهرباء', nameEn: 'Temp AI-13', unit: '°C', base: 25.6 },
  { kind: 'smoke_sensor', roomId: 'L2-elec', name: 'كاشف دخان غرفة الكهرباء', nameEn: 'Smoke BI-4', unit: '', base: 0 },
  { kind: 'elevator', roomId: 'L2-elec', name: 'المصعد الرئيسي', nameEn: 'ELEV-01', unit: '', base: 0 },
  { kind: 'power_meter', roomId: 'L2-elec', name: 'عداد طاقة المصاعد', nameEn: 'Power AV-9', unit: 'kW', base: 9.8 },
  { kind: 'fire_alarm', roomId: 'L2-corr', name: 'لوحة إنذار الحريق', nameEn: 'FACP-01', unit: '', base: 0 },
  { kind: 'motion_sensor', roomId: 'L2-corr', name: 'مستشعر حركة الممر الثاني', nameEn: 'Motion BI-5', unit: '', base: 0 },
  { kind: 'light', roomId: 'L2-corr', name: 'إضاءة الممر الثاني', nameEn: 'Light BO-15', unit: '', base: 0 },
  { kind: 'temp_sensor', roomId: 'L2-library', name: 'مستشعر حرارة المكتبة', nameEn: 'Temp AI-14', unit: '°C', base: 22.9 },
  { kind: 'light', roomId: 'L2-library', name: 'إضاءة المكتبة', nameEn: 'Light BO-16', unit: '', base: 0 },
  { kind: 'vav', roomId: 'L2-library', name: 'وحدة تكييف المكتبة', nameEn: 'VAV-302', unit: '°C', base: 23 },
];

function objectSpec(kind: Device['kind']): Device['bacnetObject'] {
  switch (kind) {
    case 'temp_sensor':
    case 'humidity_sensor':
    case 'co2_sensor':
      return { objectType: 'analog-input', objectNumber: 0 };
    case 'power_meter':
      return { objectType: 'analog-value', objectNumber: 0 };
    case 'motion_sensor':
    case 'smoke_sensor':
      return { objectType: 'binary-input', objectNumber: 0 };
    case 'light':
      return { objectType: 'binary-output', objectNumber: 0 };
    case 'vav':
      return { objectType: 'analog-value', objectNumber: 0 };
    case 'camera':
    case 'elevator':
    case 'fire_alarm':
      return { objectType: 'binary-value', objectNumber: 0 };
  }
}

export function createDevices(): Device[] {
  const devices: Device[] = [];
  let bacDeviceId = 501;
  let objNum = 1;
  const seen = new Map<string, number>();
  for (const seed of DEVICE_SEEDS) {
    const seenKey = seed.kind + seed.roomId;
    let devId = seen.get(seenKey);
    if (devId === undefined) {
      devId = bacDeviceId++;
      seen.set(seenKey, devId);
    }
    const spec = objectSpec(seed.kind);
    devices.push({
      id: `${seed.roomId}:${seed.kind}`,
      kind: seed.kind,
      name: seed.name,
      nameEn: seed.nameEn,
      roomId: seed.roomId,
      floor: seed.roomId.split('-')[0] as FloorId,
      value: seed.base,
      on: seed.base > 0.5,
      status: 'online',
      deviceId: devId,
      bacnetObject: { ...spec, objectNumber: objNum++ },
      setpoint: seed.kind === 'vav' ? seed.base : undefined,
      damper: seed.kind === 'vav' ? 55 : undefined,
      kw: seed.kind === 'power_meter' ? seed.base : undefined,
      unit: seed.unit,
      history: Array.from({ length: 24 }, () => seed.base * (0.96 + Math.random() * 0.08)),
    });
  }
  return devices;
}

export const BUILDING: Building = {
  name: 'برج أفق الذكية',
  nameEn: 'OFUQ Smart Tower',
  floors: FLOORS,
  rooms: ROOMS,
};

export function roomById(id: string): Room | undefined {
  return ROOMS.find((r) => r.id === id);
}
