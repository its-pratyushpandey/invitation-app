<instructions>
# 🚨 MANDATORY: CHANGELOG TRACKING 🚨

You MUST maintain this file to track your work across messages. This is
NON-NEGOTIABLE.

## INSTRUCTIONS
- MAX 5 lines per entry; be concise but informative.
- Include file paths of key files modified or discovered.
- Note patterns and conventions found in the codebase.
- Sort entries by date in DESCENDING order (most recent first).
- Update this file at the END of EVERY response.
- Keep this file under 300 lines; summarize or remove old entries if necessary.
</instructions>
<changelog>
## 2026-12-19 — Full animation & Ganesha parity upgrade (100% QA PASS)
- Integrated uploaded 3D sculpted Ganesh Bhagwan temple shrine (`public/assets/ganesha-shrine.jpg`, centered & feathered) into both Hero open sanctum and Footer; upgraded `GaneshaEmblem.tsx` to rich filled burgundy calligraphic artwork.
- Restored all reference animations: Hero blur-to-clear stagger + tap border pulse, realistic shaded SVG falling rose petals, shaded 3D pink silk drapery toran, Couple `clip-circle` reveal + diamond mandala rings + `zoom-loop` lotus, synchronized 4-layer split-flap countdown + metallic gold rivets, Polaroid drag-scroll + edge fade mask, Rituals `im-bl-sway` + staggered fade + local petals, RSVP mandap backdrop + capsule `999px` pills + smooth decline collapse, pulsing/bobbing Leaflet pins, and rising SVG hearts.
- Verified 100% PASS across Desktop (`1440x900`) and Mobile (`390x844`): clean Hero spacing above Ganesha crown, zero plaque overlaps, visible couple portraits, zero split-flap desync, unfolded mobile rituals, zero box seam on footer shrine, and clean `npm run build`.
## 2026-12-19 — Full luxury wedding invitation rebuild & QA polish
- Rebuilt all 10 sections matching reference layout, typography, colors, animations, and interactions with bespoke illustrations (`public/assets/*`) and synthesized Raga Bhupali music (`wedding-music.m4a`).
- Personalized itinerary from handwritten note in `src/data/weddingData.ts` (Tiwari Family, 27 Jan – 3 Feb 2027, Mariahu/Jaunpur) and removed all reference couple data and unused scaffold files.
- Added interactive gold scratch card + confetti, 3D split-flap countdown, Polaroid clothesline + lightbox, scroll-tracking airplane rituals timeline, persistent RSVP + WhatsApp share, and Leaflet venue map.
- Verified with `npm run build` and multi-viewport browser QA (1440px, 768px, 390px); fixed ritual unfold, seamless multiply blending, full-bleed torans, plaque safe bounds, gallery chevron clearance, and map popup layout.
## 2026-11-30 — Wedding components and setup
- Wired the React app entry and overlay components; preview stays closed on load.
- Updated the five ritual cards, invitation backgrounds, fonts, and Tailwind theme.
- TypeScript project references and Vite types pass `npm run build`; files: `src/App.tsx`, `src/sections/WeddingRituals/`, `tsconfig*.json`, `tailwind.config.js`, `tailwind.css`.
</changelog>
