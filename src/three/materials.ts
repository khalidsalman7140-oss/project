import * as THREE from 'three';

export const COLORS = {
  floorSlab: 0x132029,
  wall: 0x1b2a33,
  glass: 0x0f2e3a,
  glassEmissive: 0x103c4d,
  corridor: 0x0d1a20,
  device: 0x2dd4bf,
  deviceOff: 0x27323a,
  alarm: 0xef4444,
  accent: 0x10b981,
};

export const slabMaterial = new THREE.MeshStandardMaterial({
  color: COLORS.floorSlab,
  roughness: 0.85,
  metalness: 0.1,
});

export const wallMaterial = new THREE.MeshStandardMaterial({
  color: COLORS.wall,
  roughness: 0.7,
  metalness: 0.15,
});

export const glassMaterial = new THREE.MeshStandardMaterial({
  color: COLORS.glass,
  roughness: 0.15,
  metalness: 0.6,
  transparent: true,
  opacity: 0.45,
  emissive: new THREE.Color(COLORS.glassEmissive),
  emissiveIntensity: 0.25,
});

export function makeLightMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0xfff7d6,
    emissive: new THREE.Color(0xffe9a8),
    emissiveIntensity: 0,
    roughness: 0.4,
  });
}

export function makeStatusMaterial(color: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: new THREE.Color(color),
    emissiveIntensity: 0.7,
    roughness: 0.3,
  });
}
