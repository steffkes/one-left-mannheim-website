<script setup>
const { strecke, takt } = await useEvent();

useHead({ title: "Regeln" });
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <h2 class="title is-3">Die Regeln</h2>

      <div class="content">
        <ol class="regeln">
          <li>
            <strong>Eine Runde:</strong> {{ strecke.stufen }} Stufen rauf, oben
            rüber, auf der anderen Seite runter, zurück zum Start.
          </li>
          <li><strong>Alle starten gemeinsam</strong> – jede Runde.</li>
          <li>
            <strong>Erste Stunde: alle {{ takt.ersterTakt }} Minuten ein
              Start.</strong>
            Jede volle Stunde {{ takt.kuerzerProStunde }} Minuten weniger – bis
            {{ takt.minTakt }} Minuten. Dann bleibt es bei {{ takt.minTakt }},
            bis nur noch eine:r übrig ist.
          </li>
          <li>
            <strong>Nicht zurück beim nächsten Start? Raus.</strong> Wer früher
            da ist, hat Pause.
          </li>
          <li><strong>Wer als Letzte:r übrig bleibt, gewinnt.</strong></li>
        </ol>
      </div>

      <TaktTreppe class="mt-6 mb-5" />

      <p class="has-text-grey">Termin, Startzeit und Ausrüstung: folgt.</p>
    </div>
  </section>
</template>

<style scoped>
.regeln li {
  font-size: 1.15rem;
  margin-bottom: 0.4rem;
}
</style>
