# Project memory

## Product intent & audience

- Smart Building IoT educational platform: interactive 3D digital twin (برج "أفق الذكية"), BACnet protocol simulation, multi-user mobile control via QR code, and educational modules for IoT learning.
- Arabic-first audience; full Arabic UI with RTL layout. Copyright: خالد سلمان 2027, with his contact info in the platform footer.

## Brand personality & voice

- Fictional brand: "أفق الذكية — OFUQ Smart Building Systems".
- Tone: professional, premium, educational; Arabic scientific content including embedded educational videos.

## Visual design & UX direction

- Dark, luxurious identity; emerald/teal accents; explicitly no purple. Full RTL Arabic interface.
- Cinematic display mode for hall screens; animated data-flow columns from devices to BMS.
- 3D building: drag to orbit, zoom, click any device for details, floor filtering, moving elevator and staff avatar.
- Production-worthy, non-generic aesthetics (per `.bolt/prompt` global instructions).

## Decisions, constraints & rationale

- Framework: Vite + React (JSX, Tailwind, lucide-react, `@/` alias per `.bolt/prompt`; avoid extra UI/icon packages unless necessary).
- Building: 3 floors, 17 real rooms (lobby, BMS control room, data center, café, open offices, meeting hall, IoT lab, executive offices, server room, electrical/elevator room…), elevators, doors, corridors, staff avatar.
- 75 simulated devices wired to a simulation engine ticking every 2s and a functional BACnet layer (Who-Is, ReadProperty, WriteProperty, COV, Event Notification with priority array); live message log with direction and payload.
- Real controls: lighting on/off, VAV HVAC with physical curve, fault injection/repair, device disconnection.
- Fire emergency drill per room: smoke → alarm → evacuation lighting at highest priority → reset.
- Student session: real QR code scanned from phone, join by name, points, leaderboard, "اصطياد الأعطال" competition (25-point reward).
- Learning path: 6 sequential stations (IoT → sensors → networks → data → BMS → BACnet in depth) with 3 working videos.
- Delivery status: platform complete, build passed; preview running in Bolt; publishing via Publish button (.bolt.host link); `render.yaml` included for free Render Blueprint deployment; source archive `ofuq-smart-building.tar.gz` (77KB) at project root; total cost zero (free tiers only, no paid DB/servers).

## Open questions & assumptions

- QR multi-user join currently works on a single device only (no backend/database); real cross-device sync is the next priority — assume lightweight session join, no real credentials; any access codes must be stored securely, never hardcoded.
- Educational video content source finalized (3 embedded); more content TBD.
- Render free tier assumed; confirm details in the final functionality/testing/cost report.