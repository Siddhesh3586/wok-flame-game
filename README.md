# Wok & Flame — Cooking Simulator 🍜🔥

A hands-on night-market wok cooking game. **You control the spoon** — drag it around the wok to stir, flick up to toss — and **drag ingredients from the tray into the kadhai** yourself (tap works too).

**Live:** https://siddhesh3586.github.io/wok-flame-game/

## How to play
1. Tap the gold **Light burner** button.
2. **Drag ingredients** from the tray into the wok (or tap to add). Wrong ingredients cost points. The order card checklist ticks off as you go.
3. **Spoon ghumao** — drag the spatula in circles / back-and-forth to stir. Stirring makes food cook faster and stops it burning. **Flick the spoon up** (or tap Toss / the wok) to toss.
4. Control the **heat slider**: Medium ★ is the sweet spot. High heat cooks fast but burns if you stop stirring.
5. **Serve** at 70%+ cooked before the customer's patience runs out.

## Features
- **25 dishes** across Maggi, Noodles, Fried Rice, Indo-Chinese and Starters — Maggi Goreng, Hakka/Schezwan/Singapore Noodles, Pad Thai, Ramen Bowl, Veg/Gobi Manchurian, Paneer/Soya Chilli, Crispy Corn, Honey Chilli Potato, Momos (steamed + fried), Triple Schezwan Rice and more
- **Recipe book** (📖) listing every dish with ingredients; 12 dishes unlocked from the start, serve dishes to unlock the rest
- Customer orders with requests — "Extra egg", "Extra cheese", "Less spicy", "Full teekha", "No egg" — that actually change the required ingredients
- Patience timer, cooked + burn-risk meters, steam/smoke particles, animated flame, food pieces that swirl as you stir and flip when you toss
- Scoring on accuracy, cook quality, speed, tosses and stirring → 1–3 stars, coins, combo streak, confetti on 3 stars
- 5-order shifts with summary, best shift + unlocks saved in `localStorage`
- Generated WebAudio sizzle/clicks (mute toggle), haptics on mobile, keyboard support (focus spoon → arrows stir, Space toss)
- **3D night-market scene** — CSS perspective + parallax tilt (mouse/gyro, reduced-motion safe), layered depth (bokeh → counter plane → wok → tray), 3D wok with rim/inner-wall shading, moving specular highlight, cast shadow, flame ring with embers and heat-driven counter glow, depth steam particles, raised bevel ingredient tiles, chunky physical buttons, spoon velocity tilt with moving cast shadow, toss sends food flying toward the viewer
- Mobile-first portrait layout, warm bokeh night-market look, reduced-motion support

## Tech
Vanilla HTML/CSS/JS, inline SVG wok, CSS 3D transforms + layered gradients/shadows for depth (no WebGL, no libraries), Pointer Events for drag/stir/flick (transform/opacity-only, capped particles, smooth on mobile). No backend, no external assets. Original game and artwork.
