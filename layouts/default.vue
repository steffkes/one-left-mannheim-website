<script setup>
const { event, subline } = await useEvent();

const activeModal = ref(false);

const route = useRoute();

const shareTitle = event.name + " · " + subline;

useSeoMeta({
  description: event.description,
  ogTitle: shareTitle,
  ogDescription: event.description,
  ogSiteName: event.name,
  ogLocale: "de_DE",
  ogUrl: () => event.url + (route.path === "/" ? "" : route.path),
  ogImage: event.url + "/og.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    "Der gläserne Victoria-Turm in Mannheim bei Sonnenaufgang, daneben der Hauptbahnhof",
  twitterTitle: shareTitle,
  twitterDescription: event.description,
});

const activeNavbar = ref(false);
const toggleNavbar = () => (activeNavbar.value = !activeNavbar.value);
// close the mobile menu after navigating
watch(
  () => route.path,
  () => (activeNavbar.value = false),
);

const navigation = [
  { to: "/", label: "Startseite" },
  { to: "/regeln", label: "Regeln" },
];

useHead({
  titleTemplate: (pageTitle) =>
    [pageTitle, event.name].filter(Boolean).join(" | "),
  viewport: "width=device-width, initial-scale=1",
  htmlAttrs: { lang: "de" },
  charset: "utf-8",
  meta: [
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "apple-mobile-web-app-title", content: event.name },
    { name: "theme-color", content: "#000000" },
  ],
  script: [
    {
      type: "application/ld+json",
      children: JSON.stringify(event),
    },
  ],
  link: [
    { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    {
      rel: "icon",
      type: "image/png",
      sizes: "96x96",
      href: "/favicon-96x96.png",
    },
    { rel: "shortcut icon", href: "/favicon.ico" },
    {
      rel: "apple-touch-icon",
      sizes: "180x180",
      href: "/apple-touch-icon.png",
    },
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
  <div class="columns is-gapless" style="min-height: 100vh">
    <div style="position: relative" class="column is-5">
      <!-- min-height on column needed for mobile -->
      <!-- @ mobile -->
      <div
        class="is-hidden-tablet"
        style="
          background-image: url(/images/hero.jpg);
          background-size: cover;
          background-position: 50% 30%;
          min-height: 50vh;
        "
      >
        &nbsp;
      </div>

      <!-- @ desktop -->
      <div
        class="is-hidden-touch"
        style="
          position: fixed;
          width: 42%;
          height: 100%;
          background-image: url(/images/hero.jpg);
          background-size: cover;
          background-position: 50% 50%;
        "
      >
        &nbsp;
      </div>
    </div>

    <div class="column">
      <div
        class="modal"
        :class="{ 'is-active': activeModal }"
        @click="activeModal = false"
      >
        <div class="modal-background"></div>
        <div class="modal-content">
          <p class="image">
            <img :src="'/qr-code.svg'" alt="QR-Code zu dieser Seite" />
          </p>
        </div>
      </div>
      <a
        class="is-hidden-desktop"
        @click="activeModal = true"
        style="position: fixed; right: 0px; bottom: 0px"
        ><img
          :src="'/qr-code.svg'"
          alt="QR-Code anzeigen"
          style="opacity: 0.1; height: 20px; margin: 10px"
      /></a>

      <section class="section pb-0">
        <div class="container is-max-desktop">
          <NuxtLink
            to="/"
            class="lockup"
            :aria-label="event.name + ' – Startseite'"
          >
            <OneLeftMark class="lockup-mark" label="" aria-hidden="true" />
            <span class="lockup-text">
              <span class="lockup-name">One Left</span>
              <span class="lockup-ort">Mannheim</span>
              <span class="lockup-claim">{{ subline }}</span>
            </span>
          </NuxtLink>
          <h1 class="is-sr-only">{{ event.name }} · {{ subline }}</h1>

          <nav class="navbar is-transparent mt-4" aria-label="Hauptnavigation">
            <div class="navbar-brand">
              <a
                role="button"
                class="navbar-burger"
                :class="{ 'is-active': activeNavbar }"
                aria-label="Menü"
                :aria-expanded="activeNavbar"
                @click="toggleNavbar"
              >
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
              </a>
            </div>

            <div class="navbar-menu" :class="{ 'is-active': activeNavbar }">
              <div class="navbar-start">
                <NuxtLink
                  v-for="item in navigation"
                  :key="item.to"
                  :to="item.to"
                  class="navbar-item"
                  :class="{ 'is-selected': route.path === item.to }"
                  >{{ item.label }}</NuxtLink
                >
              </div>
            </div>
          </nav>
        </div>
      </section>

      <slot />

      <CompetitionsFooter :event="event" class="px-6 pb-6" />
    </div>
  </div>
</template>

<style>
@import url("bulma");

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

/* black and white only: Bulma primary = black */
:root {
  --bulma-primary-h: 0deg;
  --bulma-primary-s: 0%;
  --bulma-primary-l: 4%;
  --bulma-link-h: 0deg;
  --bulma-link-s: 0%;
  --bulma-link-l: 4%;
}

.title,
.navbar-item {
  font-family: "Barlow Condensed", "Arial Narrow", sans-serif;
}

.title {
  color: #000;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.01em;
}

.content a:not(.button) {
  text-decoration: underline;
}

/* navigation: active page underlined in black, burger in text colour */
.navbar-burger {
  color: inherit;
}
.navbar-item {
  font-size: 1.15rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.navbar-item.is-selected,
.navbar-item.is-selected:hover {
  background: transparent;
  color: inherit;
  box-shadow: inset 0 -3px 0 currentColor;
}

/* lockup: mark + "ONE LEFT" / "MANNHEIM" / claim */
.lockup {
  display: inline-flex;
  align-items: stretch;
  gap: 1.1rem;
  color: #000;
  font-family: "Barlow Condensed", "Arial Narrow", sans-serif;
  text-transform: uppercase;
}
.lockup:hover {
  color: #000;
}
.lockup-mark {
  width: clamp(3.6rem, 11vw, 4.8rem);
  flex: none;
}
.lockup-text {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.lockup-name {
  font-weight: 800;
  font-size: clamp(2.8rem, 10vw, 4rem);
  line-height: 0.82;
}
.lockup-ort {
  font-weight: 600;
  font-size: clamp(1.1rem, 3.8vw, 1.5rem);
  letter-spacing: 0.34em;
  line-height: 1;
}
.lockup-claim {
  font-weight: 500;
  font-size: clamp(0.8rem, 2.6vw, 0.95rem);
  letter-spacing: 0.12em;
  line-height: 1;
  border-top: 2px solid currentColor;
  padding-top: 0.35rem;
}
</style>
