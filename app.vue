<script setup>
useHead({
  meta: [{ name: "theme-color", content: "#000000" }],
  link: [
    {
      rel: "preload",
      href: "/fonts/barlow-condensed-800.woff2",
      as: "font",
      type: "font/woff2",
      crossorigin: "",
    },
  ],
});
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
@font-face {
  font-family: "Barlow Condensed";
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(/fonts/barlow-condensed-500.woff2) format("woff2");
}
@font-face {
  font-family: "Barlow Condensed";
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url(/fonts/barlow-condensed-600.woff2) format("woff2");
}
@font-face {
  font-family: "Barlow Condensed";
  font-style: normal;
  font-weight: 800;
  font-display: swap;
  src: url(/fonts/barlow-condensed-800.woff2) format("woff2");
}

/* Nur Schwarz und Weiß: Primärfarbe ist Schwarz, im Dark Mode Weiß.
   --marke ist dieselbe Farbe für Zeichen, Balken und Linien */
:root {
  --schrift-marke: "Barlow Condensed", "Arial Narrow", sans-serif;
  --marke: #000;
  --bulma-primary-h: 0deg;
  --bulma-primary-s: 0%;
  --bulma-primary-l: 4%;
  --bulma-primary-invert-l: 100%;
  --bulma-link-on-scheme-l: 4%;
}
@media (prefers-color-scheme: dark) {
  :root {
    --marke: #fff;
    --bulma-primary-l: 96%;
    --bulma-primary-invert-l: 4%;
    --bulma-link-on-scheme-l: 96%;
  }
}

.title,
.navbar-item,
.button.is-primary {
  font-family: var(--schrift-marke);
}
.title {
  color: var(--marke);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.01em;
}
.navbar-item {
  font-size: 1.15rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.button.is-primary {
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

/* Schwarzes Logo: der Schatten aus dem Layer ist für weiße Logos gedacht */
.hero-column .hero-logo img {
  filter: none;
}
/* Mobil steht das Logo oben links im freien Himmel statt unten auf der Fassade.
   Das Foto ist dafür größer als die Spalte: Turm nach rechts, Baum aus dem Bild */
@media screen and (max-width: 1023px) {
  :root .hero-column {
    --logo-hoehe: min(64px, 17vw);
  }
  .hero-column .hero-image {
    background-size: 136% auto;
  }
  .hero-column .hero-brand {
    top: 1.5rem;
    bottom: auto;
  }
}

/* Links sind nicht farbig, also unterstreichen */
.content a:not(.button) {
  text-decoration: underline;
}
</style>
