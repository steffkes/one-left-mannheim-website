<script setup>
// Time per round, one bar per hour, stepping down like a staircase. Shows the
// hours down to `grafikBis`; the race itself goes on the same way after that.
const { takt } = await useEvent();

const stunden = [];
for (let h = 0; ; h++) {
  const t = takt.ersterTakt - takt.kuerzerProStunde * h;
  if (t < takt.grafikBis) break;
  stunden.push({ stunde: h, takt: t });
}

// From 100 % (left) to 40 % (right) of the brand colour. On white that is
// #000 to #999; mixed from --marke so the bars stay visible in dark mode.
const farbe = (i) => {
  const anteil = 100 - (60 * i) / (stunden.length - 1);
  return `color-mix(in srgb, var(--marke) ${anteil}%, transparent)`;
};
</script>

<template>
  <figure class="takt-treppe">
    <div
      class="stufen"
      role="img"
      :aria-label="`Zeit pro Runde, ein Balken pro Stunde: in der ersten Stunde ${takt.ersterTakt} Minuten, jede Stunde ${takt.kuerzerProStunde} weniger; gezeigt sind die ersten ${stunden.length} Stunden`"
    >
      <div
        v-for="(s, i) in stunden"
        :key="s.stunde"
        class="stufe"
        :style="{
          height: (s.takt / takt.ersterTakt) * 100 + '%',
          background: farbe(i),
        }"
      >
        <span class="wert">{{ s.takt }}</span>
      </div>
    </div>
    <div class="achse" aria-hidden="true">
      <span v-for="s in stunden" :key="s.stunde">{{ s.stunde + 1 }}.</span>
    </div>
    <figcaption>Ein Balken = eine Stunde · Zahl = Minuten pro Runde</figcaption>
  </figure>
</template>

<style scoped>
.takt-treppe {
  font-family: var(--schrift-marke);
  margin: 0;
}

.stufen {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 11rem;
  margin-top: 1.8rem;
}

.stufe {
  flex: 1;
  position: relative;
  min-height: 2px;
}

.wert {
  position: absolute;
  bottom: 100%;
  left: 0;
  right: 0;
  text-align: center;
  font-weight: 800;
  font-size: clamp(0.75rem, 2.6vw, 1.1rem);
  line-height: 1.4;
  color: var(--marke);
}

.achse {
  display: flex;
  gap: 3px;
  font-size: 0.8rem;
  color: var(--bulma-text-weak);
  margin-top: 0.3rem;
}

.achse span {
  flex: 1;
  text-align: center;
}

figcaption {
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  text-align: center;
  text-wrap: balance;
  margin-top: 0.25rem;
}
</style>
