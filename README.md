# Ring Swipe — Graybox (Pixi ring + DOM card)

Phase-1 graybox focused on UX:
- DOM foreground **swipe card** (Framer Motion + use-gesture)
- **Pixi ring preview** with color-coded boxes
- Actions currency: start 50; **swipe/attack/harvest/build cost 1**
- Tap EMPTY => **build** (+1)
- Tap RESOURCE => **harvest wood** (+1–3)
- Tap MONSTER => **combat** (tap to reduce HP by ATK)

## Run
```bash
npm i
npm run dev
```

## Colors
- MONSTER: green (sprite sheet block used as placeholder in card)
- RESOURCE: gold #DF9B29
- EMPTY: gray #404040

## Where to swap in polish later
- `src/ui/RingPreview.tsx`: replace rectangles with glyphs or sprites.
- `src/ui/Card.tsx`: map atlas frames via `backgroundPosition`.
- `src/ring/gen.ts`: tune distribution/tiers.
- `src/state/store.ts`: game numbers and costs.
