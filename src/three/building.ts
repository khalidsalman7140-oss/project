import * as THREE from 'three';
import type { Device, Room } from '@/core/types';
import { ROOMS } from '@/core/building';
import { STAFF } from '@/core/staff';
import {
  COLORS,
  glassMaterial,
  makeLightMaterial,
  makeStatusMaterial,
  slabMaterial,
  wallMaterial,
} from './materials';

export const FLOOR_HEIGHT = 3.2;
export const PLAN_W = 20;
export const PLAN_D = 14;

export interface DeviceMarker {
  device: Device;
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
}

export interface PacketStream {
  line: THREE.Line;
  mat: THREE.LineDashedMaterial;
  born: number;
}

export interface BuildingModel {
  group: THREE.Group;
  deviceMarkers: DeviceMarker[];
  roomLights: Map<string, THREE.MeshStandardMaterial[]>;
  roomGlows: Map<string, THREE.Mesh[]>;
  packetStreams: PacketStream[];
  elevatorCar: THREE.Mesh;
  avatar: THREE.Mesh;
  staffFigures: { id: string; group: THREE.Group }[];
}

function box(w: number, h: number, d: number, mat: THREE.Material): THREE.Mesh {
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
}

function roomFurniture(room: Room, group: THREE.Group) {
  const y = 0.15;
  const mat = new THREE.MeshStandardMaterial({ color: 0x1f333f, roughness: 0.8 });
  const cx = room.x + room.w / 2;
  const cz = room.z + room.d / 2;
  switch (room.type) {
    case 'open_office':
    case 'executive': {
      const rows = Math.min(3, Math.floor(room.w / 2.4));
      for (let i = 0; i < rows; i++) {
        const desk = box(1.6, 0.08, 0.8, mat);
        desk.position.set(room.x + 1.2 + i * 2.2, y, cz);
        group.add(desk);
        const desk2 = desk.clone();
        desk2.position.z = cz + 1.6;
        group.add(desk2);
      }
      break;
    }
    case 'meeting': {
      const table = box(2.6, 0.1, 1.2, mat);
      table.position.set(cx, y, cz);
      group.add(table);
      break;
    }
    case 'datacenter':
    case 'server': {
      for (let i = 0; i < 3; i++) {
        const rack = box(
          0.7,
          1.6,
          0.9,
          new THREE.MeshStandardMaterial({
            color: 0x0a1a22,
            emissive: new THREE.Color(0x0d3a4a),
            emissiveIntensity: 0.5,
            roughness: 0.4,
          }),
        );
        rack.position.set(room.x + 1.2 + i * 1.4, 0.8, cz);
        group.add(rack);
      }
      break;
    }
    case 'cafe': {
      for (let i = 0; i < 3; i++) {
        const table = box(1, 0.06, 1, mat);
        table.position.set(room.x + 1.2 + i * 1.8, y, cz);
        group.add(table);
      }
      break;
    }
    case 'lobby': {
      const desk = box(2.4, 0.9, 0.8, mat);
      desk.position.set(cx, 0.45, room.z + room.d - 1);
      group.add(desk);
      break;
    }
    default:
      break;
  }
}

export function buildRoomWalls(room: Room, level: number): THREE.Group {
  const g = new THREE.Group();
  const y = level * FLOOR_HEIGHT;
  const h = FLOOR_HEIGHT - 0.4;
  const t = 0.12;
  const wallA = box(room.w, h, t, wallMaterial);
  wallA.position.set(room.x + room.w / 2, y + h / 2 + 0.25, room.z);
  g.add(wallA);
  const wallB = box(t, h, room.d, wallMaterial);
  wallB.position.set(room.x, y + h / 2 + 0.25, room.z + room.d / 2);
  g.add(wallB);
  if (room.type === 'corridor') {
    const carpet = box(
      room.w,
      0.05,
      room.d,
      new THREE.MeshStandardMaterial({ color: COLORS.corridor, roughness: 0.95 }),
    );
    carpet.position.set(room.x + room.w / 2, y + 0.16, room.z + room.d / 2);
    g.add(carpet);
  }
  roomFurniture(room, g);
  return g;
}

export function placeDeviceInRoom(room: Room, index: number, total: number): THREE.Vector3 {
  const cx = room.x + room.w / 2;
  const cz = room.z + room.d / 2;
  const cols = Math.min(4, total);
  const col = index % cols;
  const row = Math.floor(index / cols);
  const x = cx + (col - (cols - 1) / 2) * 0.9;
  const z = cz + (row - Math.max(0, Math.ceil(total / cols) - 1) / 2) * 0.9 + 0.8;
  return new THREE.Vector3(x, 0, z);
}

const KIND_COLOR: Record<string, number> = {
  temp_sensor: 0x38bdf8,
  humidity_sensor: 0x22d3ee,
  co2_sensor: 0xf59e0b,
  motion_sensor: 0xa3e635,
  smoke_sensor: 0xf87171,
  light: 0xffe9a8,
  vav: 0x2dd4bf,
  power_meter: 0xfbbf24,
  camera: 0x94a3b8,
  elevator: 0xe879f9,
  fire_alarm: 0xef4444,
};

export function buildDeviceMarker(device: Device, pos: THREE.Vector3, level: number): DeviceMarker {
  const y = level * FLOOR_HEIGHT + 0.55;
  const color = KIND_COLOR[device.kind] ?? COLORS.device;
  const mat = makeStatusMaterial(color);
  const geom =
    device.kind === 'light'
      ? new THREE.SphereGeometry(0.16, 12, 12)
      : new THREE.CylinderGeometry(0.12, 0.12, 0.34, 10);
  const mesh = new THREE.Mesh(geom, mat);
  mesh.position.set(pos.x, y, pos.z);
  mesh.userData.deviceId = device.id;
  return { device, mesh, basePos: mesh.position.clone() };
}

export function buildBuilding(devices: Device[]): BuildingModel {
  const group = new THREE.Group();
  const deviceMarkers: DeviceMarker[] = [];
  const roomLights = new Map<string, THREE.MeshStandardMaterial[]>();
  const roomGlows = new Map<string, THREE.Mesh[]>();

  // Roof + rooftop units
  const roof = box(PLAN_W + 0.4, 0.2, PLAN_D + 0.4, wallMaterial);
  roof.position.set(0, 3 * FLOOR_HEIGHT + 0.1, 0);
  group.add(roof);
  for (let i = 0; i < 3; i++) {
    const ahu = box(
      1.2,
      0.7,
      1,
      new THREE.MeshStandardMaterial({ color: 0x223540, roughness: 0.6, metalness: 0.3 }),
    );
    ahu.position.set(-4 + i * 4, 3 * FLOOR_HEIGHT + 0.55, -2 + (i % 2) * 4);
    group.add(ahu);
  }
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.06, 2.2, 8),
    new THREE.MeshStandardMaterial({ color: 0x374a56, roughness: 0.5, metalness: 0.6 }),
  );
  mast.position.set(6, 3 * FLOOR_HEIGHT + 1.2, 3);
  group.add(mast);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), makeStatusMaterial(COLORS.accent));
  beacon.position.set(6, 3 * FLOOR_HEIGHT + 2.35, 3);
  group.add(beacon);

  // Elevator shaft + car
  const shaft = box(
    1.6,
    3 * FLOOR_HEIGHT + 0.6,
    1.6,
    new THREE.MeshStandardMaterial({ color: 0x18242d, roughness: 0.6, metalness: 0.3 }),
  );
  shaft.position.set(9.2, (3 * FLOOR_HEIGHT) / 2, -4.2);
  group.add(shaft);
  const elevatorCar = box(1.2, 0.15, 1.2, makeStatusMaterial(0x2dd4bf));
  elevatorCar.position.set(9.2, FLOOR_HEIGHT / 2, -4.2);
  group.add(elevatorCar);

  // Staff avatar (roaming visitor)
  const avatar = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.16, 0.4, 4, 8),
    makeStatusMaterial(0xffe9a8),
  );
  avatar.position.set(-3, FLOOR_HEIGHT + 0.6, 2);
  group.add(avatar);

  // Rooms and devices
  const devicesByRoom = new Map<string, Device[]>();
  for (const d of devices) {
    const arr = devicesByRoom.get(d.roomId) ?? [];
    arr.push(d);
    devicesByRoom.set(d.roomId, arr);
  }

  for (const room of ROOMS) {
    const level = room.floor === 'G' ? 0 : room.floor === 'L1' ? 1 : 2;
    group.add(buildRoomWalls(room, level));

    const glowMeshes: THREE.Mesh[] = [];
    const plate = box(room.w - 0.3, 0.04, room.d - 0.3, makeLightMaterial());
    plate.position.set(room.x + room.w / 2, level * FLOOR_HEIGHT + 0.17, room.z + room.d / 2);
    group.add(plate);
    glowMeshes.push(plate);
    roomGlows.set(room.id, glowMeshes);

    const devs = devicesByRoom.get(room.id) ?? [];
    const lights: THREE.MeshStandardMaterial[] = [];
    devs.forEach((d, i) => {
      const pos = placeDeviceInRoom(room, i, devs.length);
      const marker = buildDeviceMarker(d, pos, level);
      group.add(marker.mesh);
      deviceMarkers.push(marker);
      if (d.kind === 'light') lights.push(marker.mesh.material as THREE.MeshStandardMaterial);
    });
    if (lights.length) roomLights.set(room.id, lights);
  }

  // Staff figures: one 3D person per staff member, standing in their room.
  const staffFigures: { id: string; group: THREE.Group }[] = [];
  const ROLE_COLOR: Record<string, number> = {
    bms: 0x2dd4bf,
    network: 0x38bdf8,
    research: 0xa3e635,
    energy: 0xfbbf24,
    security: 0xf87171,
    operations: 0xe879f9,
  };
  for (const member of STAFF) {
    const room = ROOMS.find((r) => r.id === member.roomId);
    if (!room) continue;
    const level = room.floor === 'G' ? 0 : room.floor === 'L1' ? 1 : 2;
    const y = level * FLOOR_HEIGHT;
    const px = room.x + room.w / 2;
    const pz = room.z + room.d / 2;

    const person = new THREE.Group();
    const color = ROLE_COLOR[member.jobId] ?? 0x2dd4bf;
    const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.5, emissive: new THREE.Color(color), emissiveIntensity: 0.35 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe8cfa8, roughness: 0.7 });

    const legs = box(0.26, 0.5, 0.2, new THREE.MeshStandardMaterial({ color: 0x1c2b36, roughness: 0.8 }));
    legs.position.y = 0.25;
    person.add(legs);
    const torso = box(0.4, 0.5, 0.24, bodyMat);
    torso.position.y = 0.75;
    person.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), skinMat);
    head.position.y = 1.12;
    person.add(head);
    const halo = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 24), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, side: THREE.DoubleSide }));
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.03;
    person.add(halo);

    person.position.set(px, y, pz);
    person.userData.staffId = member.id;
    group.add(person);
    staffFigures.push({ id: member.id, group: person });
  }

  return {
    group,
    deviceMarkers,
    roomLights,
    roomGlows,
    packetStreams: [],
    elevatorCar,
    avatar,
    staffFigures,
  };
}

export function updateStaffFigures(model: BuildingModel, t: number, focusFloor: number | null | undefined) {
  for (const fig of model.staffFigures) {
    fig.group.rotation.y = Math.sin(t / 3000 + fig.group.position.x) * 0.4;
    const bob = Math.sin(t / 900 + fig.group.position.z) * 0.03;
    fig.group.position.y = Math.floor(fig.group.position.y / FLOOR_HEIGHT) * FLOOR_HEIGHT + bob;
    const lvl = Math.floor(fig.group.position.y / FLOOR_HEIGHT);
    fig.group.visible = focusFloor === null || focusFloor === undefined || lvl === focusFloor;
  }
}

export function updateDeviceMarkers(model: BuildingModel, devices: Device[]) {
  for (const m of model.deviceMarkers) {
    const d = devices.find((x) => x.id === m.mesh.userData.deviceId);
    if (!d) continue;
    const mat = m.mesh.material as THREE.MeshStandardMaterial;
    const binary = ['light', 'camera', 'elevator', 'fire_alarm', 'motion_sensor', 'smoke_sensor'].includes(d.kind);
    const active = d.status !== 'offline' && (binary ? d.on : true);
    if (d.status === 'fault') {
      mat.emissive.setHex(COLORS.alarm);
      mat.emissiveIntensity = 1;
      mat.color.setHex(COLORS.alarm);
    } else if (d.status === 'offline') {
      mat.emissiveIntensity = 0.02;
      mat.color.setHex(COLORS.deviceOff);
    } else {
      mat.emissive.setHex(KIND_COLOR[d.kind] ?? COLORS.device);
      mat.emissiveIntensity = active ? 0.7 + Math.sin(Date.now() / 300) * 0.2 : 0.12;
    }
    m.mesh.scale.setScalar(1 + Math.sin(Date.now() / 500 + m.basePos.x) * 0.04);
  }
}

export function updateRoomLights(model: BuildingModel, devices: Device[]) {
  const fire = devices.find((d) => d.kind === 'fire_alarm');
  const emergency = fire && fire.value > 0.5;
  for (const [roomId, mats] of model.roomLights) {
    const roomLights = devices.filter((d) => d.kind === 'light' && d.roomId === roomId);
    const anyOn = roomLights.some((d) => d.on && d.status === 'online');
    for (const mat of mats) {
      mat.emissiveIntensity = anyOn || emergency ? 1.4 : 0.03;
      mat.emissive.setHex(emergency ? 0xff6b6b : 0xffe9a8);
    }
  }
  for (const [roomId, meshes] of model.roomGlows) {
    const roomLights = devices.filter((d) => d.kind === 'light' && d.roomId === roomId);
    const anyOn = roomLights.some((d) => d.on && d.status === 'online');
    for (const mesh of meshes) {
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = anyOn ? 0.5 : 0.04;
    }
  }
}

export function updateElevator(model: BuildingModel, devices: Device[]) {
  const elev = devices.find((d) => d.kind === 'elevator');
  if (!elev) return;
  const targetY = (elev.value + 0.5) * FLOOR_HEIGHT;
  model.elevatorCar.position.y += (targetY - model.elevatorCar.position.y) * 0.04;
}

const AVATAR_PATH: THREE.Vector3[] = [
  new THREE.Vector3(-6, 0.6, 2),
  new THREE.Vector3(2, 0.6, 4),
  new THREE.Vector3(6, 0.6, -2),
  new THREE.Vector3(-2, 0.6, -4),
  new THREE.Vector3(-6, 0.6, 2),
];

export function updateAvatar(model: BuildingModel, t: number) {
  const cycle = 24000;
  const phase = (t % cycle) / cycle;
  const seg = Math.floor(phase * (AVATAR_PATH.length - 1));
  const local = phase * (AVATAR_PATH.length - 1) - seg;
  model.avatar.position.lerpVectors(AVATAR_PATH[seg], AVATAR_PATH[seg + 1], local);
  const floorLevel = Math.floor(t / 30000) % 3;
  model.avatar.position.y = floorLevel * FLOOR_HEIGHT + 0.6;
}

export function spawnPacketStream(
  model: BuildingModel,
  from: THREE.Vector3,
  to: THREE.Vector3,
  up: boolean,
): PacketStream {
  const curve = new THREE.QuadraticBezierCurve3(
    from.clone(),
    new THREE.Vector3((from.x + to.x) / 2, Math.max(from.y, to.y) + 2.5, (from.z + to.z) / 2 - 2),
    to.clone(),
  );
  const pts = curve.getPoints(40);
  const geom = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineDashedMaterial({
    color: up ? 0x2dd4bf : 0x38bdf8,
    dashSize: 0.5,
    gapSize: 0.3,
    transparent: true,
    opacity: 0.9,
  });
  const line = new THREE.Line(geom, mat);
  line.computeLineDistances();
  model.group.add(line);
  const stream: PacketStream = { line, mat, born: Date.now() };
  model.packetStreams.push(stream);
  return stream;
}

export function prunePacketStreams(model: BuildingModel, maxAge = 2600) {
  const now = Date.now();
  for (let i = model.packetStreams.length - 1; i >= 0; i--) {
    const s = model.packetStreams[i];
    if (now - s.born > maxAge) {
      model.group.remove(s.line);
      s.line.geometry.dispose();
      s.mat.dispose();
      model.packetStreams.splice(i, 1);
    } else {
      s.mat.opacity = Math.max(0, 1 - (now - s.born) / maxAge);
    }
  }
}
