<script setup>
// Time per round, hour by hour: 15 bars that step down like a staircase
const { takt } = await useEvent();
const stunden = stundenplan(takt);
</script>

<template>
  <figure class="takt-treppe">
    <div
      class="stufen"
      role="img"
      :aria-label="`Zeit pro Runde: in der ersten Stunde ${takt.ersterTakt} Minuten, jede Stunde ${takt.kuerzerProStunde} weniger, in der letzten nur noch ${stunden.at(-1).takt} Minuten`"
    >
      <div
        v-for="s in stunden"
        :key="s.stunde"
        class="stufe"
        :style="{ height: (s.takt / takt.ersterTakt) * 100 + '%' }"
      >
        <span class="wert">{{ s.takt }}</span>
      </div>
    </div>
    <div class="achse" aria-hidden="true">
      <span>1. Stunde</span>
      <span>{{ stunden.length }}. Stunde</span>
    </div>
    <figcaption>Minuten pro Runde</figcaption>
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
  border-bottom: 3px solid var(--marke);
}

.stufe {
  flex: 1;
  background: var(--marke);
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
  justify-content: space-between;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--bulma-text-weak);
  margin-top: 0.3rem;
}

figcaption {
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  text-align: center;
  margin-top: 0.25rem;
}
</style>
