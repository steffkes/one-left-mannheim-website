<script setup>
// The mark with the course written around it: one round, counter-clockwise
// from the bottom left. Same 300 × 500 grid as OneLeftMark.
const { strecke } = await useEvent();
</script>

<template>
  <svg
    viewBox="-110 -70 520 650"
    role="img"
    :aria-label="`Eine Runde: Start unten links, ${strecke.stufen} Stufen das linke Treppenhaus rauf, oben rüber, das rechte Treppenhaus runter, unten zurück zum Start`"
    class="strecke"
  >
    <g aria-hidden="true">
      <rect x="0" y="460" width="222" height="40" fill="currentColor" />
      <rect x="78" y="0" width="222" height="40" fill="currentColor" />
      <rect x="0" y="0" width="60" height="500" fill="currentColor" />
      <rect x="240" y="0" width="60" height="500" fill="currentColor" />

      <!-- start / finish -->
      <circle cx="30" cy="545" r="9" fill="currentColor" />
      <text x="12" y="557" text-anchor="end" class="label">Start</text>

      <!-- left staircase: up -->
      <text
        x="-34"
        y="250"
        transform="rotate(-90 -34 250)"
        text-anchor="middle"
        class="label"
      >
        {{ strecke.stufen }} Stufen rauf
      </text>
      <polygon points="-46,120 -22,120 -34,98" fill="currentColor" />

      <!-- traverse -->
      <text x="150" y="-26" text-anchor="middle" class="label">Oben rüber</text>
      <polygon points="256,-46 256,-22 278,-34" fill="currentColor" />

      <!-- right staircase: down -->
      <text
        x="334"
        y="250"
        transform="rotate(90 334 250)"
        text-anchor="middle"
        class="label"
      >
        Wieder runter
      </text>
      <polygon points="322,380 346,380 334,402" fill="currentColor" />

      <!-- back to the start -->
      <text x="132" y="557" class="label">Zurück</text>
      <polygon points="120,533 120,557 98,545" fill="currentColor" />
    </g>
  </svg>
</template>

<style scoped>
.strecke {
  display: block;
  width: 100%;
  height: auto;
}

.label {
  font-family: "Barlow Condensed", "Arial Narrow", sans-serif;
  font-weight: 600;
  font-size: 34px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  fill: currentColor;
}
</style>
