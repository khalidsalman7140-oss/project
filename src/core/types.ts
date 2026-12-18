export type FloorId = 'G' | 'L1' | 'L2';

export type DeviceKind =
  | 'temp_sensor'
  | 'humidity_sensor'
  | 'co2_sensor'
  | 'motion_sensor'
  | 'smoke_sensor'
  | 'light'
  | 'vav'
  | 'power_meter'
  | 'camera'
  | 'elevator'
  | 'fire_alarm';

export type DeviceStatus = 'online' | 'offline' | 'fault';

export interface BacnetObject {
  objectType:
    | 'analog-input'
    | 'analog-value'
    | 'binary-input'
    | 'binary-value'
    | 'binary-output';
  objectNumber: number;
}

export interface Device {
  id: string;
  kind: DeviceKind;
  name: string;
  nameEn: string;
  roomId: string;
  floor: FloorId;
  value: number;
  on: boolean;
  status: DeviceStatus;
  deviceId: number;
  bacnetObject: BacnetObject;
  setpoint?: number;
  damper?: number;
  kw?: number;
  unit: string;
  history: number[];
}

export type RoomType =
  | 'lobby'
  | 'reception'
  | 'bms'
  | 'datacenter'
  | 'cafe'
  | 'open_office'
  | 'meeting'
  | 'iot_lab'
  | 'executive'
  | 'server'
  | 'electrical'
  | 'corridor';

export interface Room {
  id: string;
  floor: FloorId;
  type: RoomType;
  name: string;
  nameEn: string;
  x: number;
  z: number;
  w: number;
  d: number;
  occupancy: number;
  capacity: number;
}

export interface FloorDef {
  id: FloorId;
  name: string;
  nameEn: string;
  level: number;
}

export interface Building {
  name: string;
  nameEn: string;
  floors: FloorDef[];
  rooms: Room[];
}

export type PacketDirection = 'up' | 'down';

export interface BacnetPacket {
  id: number;
  ts: number;
  from: string;
  to: string;
  service:
    | 'ReadProperty'
    | 'WriteProperty'
    | 'COV Notification'
    | 'Who-Is'
    | 'I-Am'
    | 'Event Notification';
  objectId: string;
  direction: PacketDirection;
  payload: string;
}

export type LogSeverity = 'info' | 'success' | 'warning' | 'error';

export interface SystemEvent {
  id: number;
  ts: number;
  severity: LogSeverity;
  source: string;
  message: string;
}

export type AlarmType = 'smoke' | 'overheat' | 'co2' | 'device_fault';

export interface Alarm {
  id: number;
  ts: number;
  type: AlarmType;
  deviceId: string;
  roomName: string;
  message: string;
  active: boolean;
}

export interface StudentAction {
  id: number;
  ts: number;
  studentName: string;
  action: string;
  detail: string;
  points: number;
}

export interface Student {
  id: string;
  name: string;
  joinedAt: number;
  points: number;
  lastSeen: number;
}

export interface SessionState {
  code: string;
  createdAt: number;
  students: Student[];
  actions: StudentAction[];
  challengeActive: boolean;
  challengeTargetId: string | null;
}
