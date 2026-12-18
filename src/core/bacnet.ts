import type { Alarm, BacnetPacket, Device, SystemEvent } from './types';

let packetId = 1;
let eventId = 1;
let alarmId = 1;

export interface BmsEventSink {
  onPacket(p: BacnetPacket): void;
  onEvent(e: SystemEvent): void;
  onAlarm(a: Alarm): void;
}

const SERVICE_LABEL: Record<string, string> = {
  ReadProperty: 'قراءة خاصية',
  WriteProperty: 'كتابة خاصية',
  'COV Notification': 'إشعار تغيّر قيمة',
  'Who-Is': 'اكتشاف أجهزة (Who-Is)',
  'I-Am': 'رد جهاز (I-Am)',
  'Event Notification': 'إشعار حدث',
};

export function serviceLabelAr(service: string): string {
  return SERVICE_LABEL[service] ?? service;
}

export function objectInstanceId(d: Device): string {
  return `${d.bacnetObject.objectType}:${d.bacnetObject.objectNumber}`;
}

export class BacnetLayer {
  private sink: BmsEventSink;

  constructor(sink: BmsEventSink) {
    this.sink = sink;
  }

  private emit(
    from: string,
    to: string,
    service: BacnetPacket['service'],
    objectId: string,
    direction: BacnetPacket['direction'],
    payload: string,
  ) {
    this.sink.onPacket({
      id: packetId++,
      ts: Date.now(),
      from,
      to,
      service,
      objectId,
      direction,
      payload,
    });
  }

  log(severity: SystemEvent['severity'], source: string, message: string) {
    this.sink.onEvent({ id: eventId++, ts: Date.now(), severity, source, message });
  }

  readProperty(device: Device, property = 'Present_Value'): number | boolean {
    this.emit('BMS', device.id, 'ReadProperty', objectInstanceId(device), 'down', `ReadProperty ${property}`);
    const value =
      device.kind === 'light' || device.kind === 'camera' || device.kind === 'elevator'
        ? device.on
          ? 1
          : 0
        : Math.round(device.value * 100) / 100;
    this.emit(
      device.id,
      'BMS',
      'ReadProperty',
      objectInstanceId(device),
      'up',
      `${property} = ${value}${device.unit ? ' ' + device.unit : ''}`,
    );
    return value;
  }

  writeProperty(device: Device, value: number | boolean, priority = 16): void {
    this.emit('BMS', device.id, 'WriteProperty', objectInstanceId(device), 'down', `WriteProperty priority:${priority} → ${value}`);
    const ack = device.status === 'offline' ? 'NO ACK (جهاز غير متصل)' : 'ACK';
    this.emit(device.id, 'BMS', 'WriteProperty', objectInstanceId(device), 'up', ack);
  }

  covNotification(device: Device): void {
    this.emit(
      device.id,
      'BMS',
      'COV Notification',
      objectInstanceId(device),
      'up',
      `PV = ${Math.round(device.value * 100) / 100}${device.unit ? ' ' + device.unit : ''}`,
    );
  }

  discover(devices: Device[]): void {
    this.emit('BMS', '*', 'Who-Is', 'device:0', 'down', 'Who-Is (broadcast)');
    for (const d of devices) {
      this.emit(d.id, 'BMS', 'I-Am', objectInstanceId(d), 'up', `I-Am device:${d.deviceId}`);
    }
    this.log('success', 'BACnet', `تم اكتشاف ${devices.length} جهازاً عبر الشبكة`);
  }

  alarm(device: Device, type: Alarm['type'], message: string): Alarm {
    const a: Alarm = {
      id: alarmId++,
      ts: Date.now(),
      type,
      deviceId: device.id,
      roomName: device.name,
      message,
      active: true,
    };
    this.sink.onAlarm(a);
    this.emit(device.id, 'BMS', 'Event Notification', objectInstanceId(device), 'up', message);
    return a;
  }
}

export function drift(value: number, target: number, rate: number): number {
  return value + (target - value) * rate + (Math.random() - 0.5) * 0.1;
}
