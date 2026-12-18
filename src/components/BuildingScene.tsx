import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { engine } from '@/core/engine';
import {
  buildBuilding,
  prunePacketStreams,
  spawnPacketStream,
  updateAvatar,
  updateDeviceMarkers,
  updateElevator,
  updateRoomLights,
  updateStaffFigures,
  type BuildingModel,
} from '@/three/building';

interface Props {
  className?: string;
  onDeviceClick?: (deviceId: string) => void;
  onStaffClick?: (staffId: string) => void;
  focusFloor?: number | null;
}

export default function BuildingScene({ className, onDeviceClick, onStaffClick, focusFloor }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<BuildingModel | null>(null);
  const clickRef = useRef(onDeviceClick);
  clickRef.current = onDeviceClick;
  const staffClickRef = useRef(onStaffClick);
  staffClickRef.current = onStaffClick;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060b10);
    scene.fog = new THREE.Fog(0x060b10, 30, 80);

    const camera = new THREE.PerspectiveCamera(50, mount.clientWidth / mount.clientHeight, 0.1, 200);
    camera.position.set(22, 14, 24);
    camera.lookAt(0, 3, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0x8fb5c9, 0.55));
    const dir = new THREE.DirectionalLight(0xe6f1ee, 1.1);
    dir.position.set(12, 20, 10);
    scene.add(dir);
    const accent = new THREE.PointLight(0x10b981, 1.2, 40);
    accent.position.set(0, 8, 0);
    scene.add(accent);

    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(18, 18, 0.4, 48),
      new THREE.MeshStandardMaterial({ color: 0x0a1218, roughness: 0.9 }),
    );
    ground.position.y = -0.35;
    scene.add(ground);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(18.2, 18.6, 64),
      new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.35, side: THREE.DoubleSide }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.1;
    scene.add(ring);

    const model = buildBuilding(engine.devices);
    scene.add(model.group);
    modelRef.current = model;

    let isDown = false;
    let prevX = 0;
    let prevY = 0;
    let theta = 0.75;
    let phi = 1.05;
    let radius = 32;
    const target = new THREE.Vector3(0, 4, 0);

    const updateCamera = () => {
      camera.position.set(
        target.x + radius * Math.sin(phi) * Math.cos(theta),
        target.y + radius * Math.cos(phi),
        target.z + radius * Math.sin(phi) * Math.sin(theta),
      );
      camera.lookAt(target);
    };
    updateCamera();

    const onDown = (e: PointerEvent) => {
      isDown = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDown) return;
      theta -= (e.clientX - prevX) * 0.006;
      phi = Math.min(1.45, Math.max(0.25, phi - (e.clientY - prevY) * 0.004));
      prevX = e.clientX;
      prevY = e.clientY;
      updateCamera();
    };
    const onUp = () => {
      isDown = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      radius = Math.min(70, Math.max(10, radius + e.deltaY * 0.03));
      updateCamera();
    };
    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    const raycaster = new THREE.Raycaster();
    const onClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(ndc, camera);
      const staffMeshes = model.staffFigures.map((f) => f.group);
      const staffHits = raycaster.intersectObjects(staffMeshes, true);
      if (staffHits.length > 0) {
        let obj: THREE.Object3D | null = staffHits[0].object;
        while (obj && !obj.userData.staffId) obj = obj.parent;
        if (obj) {
          staffClickRef.current?.(obj.userData.staffId as string);
          return;
        }
      }
      const meshes = model.deviceMarkers.map((m) => m.mesh);
      const hits = raycaster.intersectObjects(meshes, false);
      if (hits.length > 0 && hits[0].object.userData.deviceId) {
        clickRef.current?.(hits[0].object.userData.deviceId as string);
      }
    };
    renderer.domElement.addEventListener('click', onClick);

    let pinchDist = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        pinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY,
        );
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const d = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY,
        );
        radius = Math.min(70, Math.max(10, radius - (d - pinchDist) * 0.06));
        pinchDist = d;
        updateCamera();
      }
    };
    renderer.domElement.addEventListener('touchstart', onTouchStart, { passive: true });
    renderer.domElement.addEventListener('touchmove', onTouchMove, { passive: false });

    let raf = 0;
    let lastPacketId = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = Date.now();
      updateDeviceMarkers(model, engine.devices);
      updateRoomLights(model, engine.devices);
      updateElevator(model, engine.devices);
      updateAvatar(model, t);
      updateStaffFigures(model, t, focusFloor);
      prunePacketStreams(model);

      const latest = engine.packets[0];
      if (latest && latest.id !== lastPacketId) {
        lastPacketId = latest.id;
        const marker = model.deviceMarkers.find((m) => m.device.id === latest.from);
        if (marker) {
          const from = marker.basePos.clone();
          from.y += 0.5;
          const to = new THREE.Vector3(9.2, 3 * 3.2 + 1.2, -4.2);
          spawnPacketStream(model, from, to, latest.direction === 'up');
        }
      }

      for (const m of model.deviceMarkers) {
        const lvl = Math.floor(m.mesh.position.y / 3.2);
        m.mesh.visible = focusFloor === null || focusFloor === undefined || lvl === focusFloor;
      }

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!mount.clientWidth || !mount.clientHeight) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('wheel', onWheel);
      renderer.domElement.removeEventListener('click', onClick);
      renderer.domElement.removeEventListener('touchstart', onTouchStart);
      renderer.domElement.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
    };
  }, [focusFloor]);

  return <div ref={mountRef} className={className} style={{ touchAction: 'none' }} />;
}
