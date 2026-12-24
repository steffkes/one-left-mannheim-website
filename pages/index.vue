<script setup>
const { strecke, takt } = await useEvent();

const fakten = [
  { zahl: String(strecke.etagen), text: "Etagen" },
  { zahl: String(strecke.stufen), text: "Stufen pro Runde" },
  { zahl: "1", text: "bleibt übrig" },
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

      <div class="columns is-mobile is-gapless fakten mb-5">
        <div v-for="f in fakten" :key="f.text" class="column has-text-centered">
          <p class="fakt-zahl">{{ f.zahl }}</p>
          <p class="fakt-text">{{ f.text }}</p>
        </div>
      </div>

      <p class="mb-6">
        <a href="#mitmachen" class="button is-medium is-fullwidth cta">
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

      <div class="columns is-mobile bilder mb-5">
        <figure class="column">
          <img
            src="/images/turm/himmel.jpg"
            alt="Der gläserne Victoria-Turm vor blauem Himmel"
            loading="lazy"
          />
          <figcaption class="has-text-grey-dark is-size-7">
            {{ strecke.etagen }} Etagen. Von unten sieht er höher aus.
          </figcaption>
        </figure>
        <figure class="column">
          <img
            src="/images/turm/sonnenaufgang.jpg"
            alt="Der Victoria-Turm bei Sonnenaufgang, dahinter Mannheim"
            loading="lazy"
          />
          <figcaption class="has-text-grey-dark is-size-7">
            Von oben auch.
          </figcaption>
        </figure>
      </div>

      <h2 class="title is-3 mt-6">Die Zeit wird knapp</h2>

      <p class="is-size-5 mb-5">
        Erste Stunde: {{ takt.ersterTakt }} Minuten pro Runde. Jede Stunde
        {{ takt.kuerzerProStunde }} weniger. Wer nicht rechtzeitig zurück ist,
        ist raus.
      </p>

      <TaktTreppe class="mb-5" />

      <p class="mb-6">
        <NuxtLink to="/regeln" class="button is-fullwidth is-dark is-outlined">
          Die Regeln
        </NuxtLink>
      </p>
    </div>
  </section>

  <section class="section nacht has-text-white">
    <div class="container is-max-desktop">
      <div class="columns is-vcentered">
        <div class="column is-5">
          <OneLeftMark
            levels
            cut="#000"
            class="nacht-mark"
            label="Das One-Left-Zeichen bei Nacht: weiß auf schwarz, beide Treppenhäuser in 27 gläserne Etagen geteilt"
          />
        </div>
        <div class="column content">
          <h2 class="title is-3 has-text-white">Bis in die Nacht</h2>
          <p class="is-size-5">
            {{ strecke.etagen }} Etagen Glas und Licht. Draußen wird es dunkel.
            Drinnen wird es leer.
          </p>
        </div>
      </div>
    </div>
  </section>

  <ImageSection
    url="/images/turm/bahnhof.jpg"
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

    <div class="galerie quadrat mb-5">
      <img
        src="/images/turm/stadt.jpg"
        alt="Der Victoria-Turm am Morgen, im Hintergrund Mannheim mit dem Fernmeldeturm"
        loading="lazy"
      />
      <img
        src="/images/turm/abend.jpg"
        alt="Die gläserne Fassade des Victoria-Turms im Abendlicht"
        loading="lazy"
      />
    </div>

    <h2 id="mitmachen" class="title is-3 mt-6">Bist du die:der Letzte?</h2>

    <div class="content">
      <p>
        Trag dich ein und sei als Erste:r dran, wenn die Anmeldung öffnet. Wir
        melden uns per WhatsApp – und nur dafür ツ
      </p>

      <InterestForm />
    </div>
  </ImageSection>
</template>

<style scoped>
.claim {
  font-family: "Barlow Condensed", "Arial Narrow", sans-serif;
  font-weight: 800;
  text-transform: uppercase;
  font-size: clamp(2.2rem, 9vw, 3.6rem);
  line-height: 0.95;
  color: #000;
}

.runde {
  list-style: none;
  margin: 0;
  counter-reset: runde;
  font-family: "Barlow Condensed", "Arial Narrow", sans-serif;
  font-size: 1.4rem;
}

.runde li {
  counter-increment: runde;
  border-bottom: 2px solid #000;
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

.fakten {
  border-top: 3px solid #000;
  border-bottom: 3px solid #000;
  padding: 0.75rem 0;
}

.fakt-zahl {
  font-family: "Barlow Condensed", "Arial Narrow", sans-serif;
  font-size: clamp(2rem, 10vw, 3rem);
  white-space: nowrap;
  font-weight: 800;
  line-height: 1;
  color: #000;
}

.fakt-text {
  font-size: 0.8rem;
  color: #6b6b6b;
}

.cta {
  background: #000;
  border-color: #000;
  color: #fff;
  font-family: "Barlow Condensed", "Arial Narrow", sans-serif;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.cta:hover {
  background: #262626;
  color: #fff;
}

.diagramm {
  color: #000;
  max-width: 260px;
  margin: 0 auto;
}

.bilder {
  max-width: 480px;
  margin-left: auto;
  margin-right: auto;
}

.bilder img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
}

.bilder figcaption {
  margin-top: 0.25rem;
}

.nacht {
  background: #000;
}

.nacht .content,
.nacht .content strong {
  color: #fff;
}

.nacht-mark {
  width: 100%;
  max-width: 220px;
  margin: 0 auto;
  color: #fff;
}

.galerie {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}

.galerie img {
  display: block;
  width: 100%;
  height: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
}

.galerie.quadrat img {
  aspect-ratio: 1 / 1;
}

#mitmachen {
  scroll-margin-top: 1rem;
}
</style>
