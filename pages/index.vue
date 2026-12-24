<script setup>
const { event, subline, strecke, takt } = await useEvent();

const fakten = [
  { heading: "Etagen", title: String(strecke.etagen) },
  { heading: "Stufen pro Runde", title: String(strecke.stufen) },
  { heading: "Bleibt übrig", title: "1" },
];
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <p class="claim mb-4">
        {{ strecke.etagen }} Etagen.<br />
        {{ strecke.stufen }} Stufen.<br />
        Nur eine:r bleibt.
      </p>

      <p class="is-size-5 mb-5">
        <strong>Der Last-One-Standing-Treppenlauf im Victoria-Turm Mannheim.</strong>
        Rauf, rüber, runter – Runde um Runde, Stunde um Stunde. Bis nur noch
        eine:r steht.
      </p>

      <FaktenLeiste :fakten="fakten" class="mb-5" />

      <p class="mb-6">
        <a href="#mitmachen" class="button is-primary is-medium is-fullwidth">
          Ich bin dabei!
        </a>
      </p>

      <h2 class="title is-3">Die Runde</h2>

      <div class="columns is-vcentered mb-5">
        <div class="column is-5">
          <StreckeDiagramm class="diagramm" />
        </div>
        <div class="column">
          <ol class="runde">
            <li><strong>Rauf</strong> {{ strecke.stufen }} Stufen</li>
            <li><strong>Rüber</strong> ganz oben</li>
            <li><strong>Runter</strong> das andere Treppenhaus</li>
            <li><strong>Zurück</strong> an den Start</li>
          </ol>
          <p class="has-text-weight-bold mt-4">
            Zurück vor dem nächsten Start. Oder raus.
          </p>
        </div>
      </div>

      <div class="fixed-grid has-2-cols mb-5">
        <div class="grid">
          <figure class="cell">
            <div class="image is-3by4">
              <Foto
                src="/images/turm/himmel.jpg"
                :breite="1000"
                alt="Der gläserne Victoria-Turm vor blauem Himmel"
                loading="lazy"
              />
            </div>
            <figcaption class="has-text-grey is-size-7 mt-1">
              {{ strecke.etagen }} Etagen. Von unten sieht er höher aus.
            </figcaption>
          </figure>
          <figure class="cell">
            <div class="image is-3by4">
              <Foto
                src="/images/turm/sonnenaufgang.jpg"
                :breite="1000"
                alt="Der Victoria-Turm bei Sonnenaufgang, dahinter Mannheim"
                loading="lazy"
              />
            </div>
            <figcaption class="has-text-grey is-size-7 mt-1">
              Von oben auch.
            </figcaption>
          </figure>
        </div>
      </div>

      <h2 class="title is-3 mt-6">Die Zeit wird knapp</h2>

      <p class="is-size-5 mb-5">
        Erste Stunde: {{ takt.ersterTakt }} Minuten pro Runde. Jede Stunde
        {{ takt.kuerzerProStunde }} weniger, bis {{ takt.minTakt }}. Wer nicht
        rechtzeitig zurück ist, ist raus.
      </p>

      <TaktTreppe class="mb-5" />

      <p class="mb-6">
        <NuxtLink to="/regeln" class="button is-primary is-outlined is-fullwidth">
          Die Regeln
        </NuxtLink>
      </p>
    </div>
  </section>

  <ImageSection
    url="/images/turm/bahnhof.jpg"
    url-mobil="/images/turm/bahnhof-960.jpg"
    :position="{ y: 50 }"
    :ratio="3 / 2"
  >
    <h2 class="title is-3">Wo &amp; wann</h2>

    <div class="content">
      <p>
        <strong>Victoria-Turm Mannheim</strong>, direkt am Hauptbahnhof.<br />
        <strong>Termin: bald.</strong> Wer auf der Liste steht, erfährt ihn
        zuerst.
      </p>
    </div>

    <div class="fixed-grid has-2-cols mb-5">
      <div class="grid">
        <figure class="cell">
          <div class="image is-square">
            <Foto
              src="/images/turm/stadt.jpg"
              :breite="1000"
              alt="Der Victoria-Turm am Morgen, im Hintergrund Mannheim mit dem Fernmeldeturm"
              loading="lazy"
            />
          </div>
        </figure>
        <figure class="cell">
          <div class="image is-square">
            <Foto
              src="/images/turm/abend.jpg"
              :breite="900"
              alt="Die gläserne Fassade des Victoria-Turms im Abendlicht"
              loading="lazy"
            />
          </div>
        </figure>
      </div>
    </div>

    <h2 id="mitmachen" class="title is-3 mt-6">Bist du die:der Letzte?</h2>

    <div class="content">
      <p>
        Trag dich ein und sei als Erste:r dran, wenn die Anmeldung öffnet. Wir
        melden uns per WhatsApp – und nur dafür ツ
      </p>

      <InterestForm
        :event="event"
        :subline="subline"
        :texte="{ dankeTitel: 'Danke, du stehst auf der Liste.' }"
        farbe="is-primary"
      />
    </div>
  </ImageSection>
</template>

<style scoped>
/* Nur, was Bulma nicht mitbringt */
.claim {
  font-family: var(--schrift-marke);
  font-weight: 800;
  text-transform: uppercase;
  font-size: clamp(2.2rem, 9vw, 3.6rem);
  line-height: 0.95;
  color: var(--marke);
}

.runde {
  list-style: none;
  margin: 0;
  counter-reset: runde;
  font-family: var(--schrift-marke);
  font-size: 1.4rem;
}

.runde li {
  counter-increment: runde;
  border-bottom: 2px solid var(--marke);
  padding: 0.3rem 0;
}

.runde li::before {
  content: counter(runde) " ";
  font-weight: 800;
  margin-right: 0.4rem;
}

.runde strong {
  font-weight: 800;
  text-transform: uppercase;
  margin-right: 0.4rem;
}

.diagramm {
  color: var(--marke);
  max-width: 260px;
  margin: 0 auto;
}

.image img {
  object-fit: cover;
  height: 100%;
}

#mitmachen {
  scroll-margin-top: 1rem;
}
</style>
