<script setup>
// The "1 L" mark: an L on the left, a 1 (an L turned 180°) on the right.
// Together they form a 3:5 rectangle, and the rectangle is the course:
// L vertical = left staircase (up), 1 top bar = traverse, 1 vertical =
// right staircase (down), L foot = back to the start.
//
// Drawn on a 300 × 500 grid. The staircases are heavier than the bars.
// `levels` cuts each staircase into 27 glass levels (night version, large
// sizes only); `cut` is the colour of those lines (the background).
const props = defineProps({
  levels: { type: Boolean, default: false },
  cut: { type: String, default: "#000" },
  label: {
    type: String,
    default:
      "One Left Mannheim: ein L links und eine 1 rechts, zusammen ein Rechteck – die Strecke",
  },
});

const W = 300;
const H = 500;
const s = 60; // staircases
const h = 40; // horizontal bars
const g = 18; // gaps
const ETAGEN = 27;

const barW = W - s - g;

const levelPath = computed(() => {
  if (!props.levels) return "";
  let d = "";
  for (let i = 1; i < ETAGEN; i++) {
    const y = ((i * H) / ETAGEN).toFixed(2);
    // skip where a bar joins the staircase
    if (y < H - h) d += `M0 ${y}H${s}`;
    if (y > h) d += `M${W - s} ${y}H${W}`;
  }
  return d;
});
</script>

<template>
  <svg
    :viewBox="`0 0 ${W} ${H}`"
    role="img"
    :aria-label="label"
    class="one-left-mark"
  >
    <rect :x="0" :y="H - h" :width="barW" :height="h" fill="currentColor" />
    <rect :x="s + g" :y="0" :width="barW" :height="h" fill="currentColor" />
    <rect :x="0" :y="0" :width="s" :height="H" fill="currentColor" />
    <rect :x="W - s" :y="0" :width="s" :height="H" fill="currentColor" />
    <path
      v-if="levels"
      :d="levelPath"
      :stroke="cut"
      stroke-width="2"
      fill="none"
    />
  </svg>
</template>

<style scoped>
.one-left-mark {
  display: block;
  height: auto;
}
</style>
