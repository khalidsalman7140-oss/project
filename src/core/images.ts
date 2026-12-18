// Real room photos (Pexels, license-free) mapped to room types
// so every space in the building can be entered and seen.

export const BUILDINGHero =
  'https://images.pexels.com/photos/40431415/pexels-photo-40431415.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const ROOM_IMAGES: Record<string, string> = {
  lobby:
    'https://images.pexels.com/photos/41295214/pexels-photo-41295214.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  reception:
    'https://images.pexels.com/photos/5371683/pexels-photo-5371683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bms: 'https://images.pexels.com/photos/38217230/pexels-photo-38217230.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  datacenter:
    'https://images.pexels.com/photos/37730211/pexels-photo-37730211.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  server:
    'https://images.pexels.com/photos/17323801/pexels-photo-17323801.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  cafe: 'https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  open_office:
    'https://images.pexels.com/photos/36631701/pexels-photo-36631701.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  executive:
    'https://images.pexels.com/photos/6794970/pexels-photo-6794970.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  meeting:
    'https://images.pexels.com/photos/5869295/pexels-photo-5869295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  iot_lab:
    'https://images.pexels.com/photos/5483245/pexels-photo-5483245.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  electrical:
    'https://images.pexels.com/photos/33706880/pexels-photo-33706880.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  corridor:
    'https://images.pexels.com/photos/13219418/pexels-photo-13219418.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export function roomImage(type: string): string {
  return ROOM_IMAGES[type] ?? BUILDINGHero;
}
