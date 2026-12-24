import { existsSync } from "node:fs";
import { event } from "./event.js";

// Liegt der Layer zum Entwickeln in layers/, lädt Nuxt ihn von dort –
// dann nicht zusätzlich von GitHub, sonst ist alles doppelt registriert.
// install: Nuxt installiert die Abhängigkeiten des Layers (z. B. uqr).
const devLayer = existsSync(new URL("./layers/dev-competitions", import.meta.url));

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  features: {
    inlineStyles: false,
  },
  extends: devLayer
    ? []
    : // Gerüst und Bausteine der Wettkampfseiten (main enthält nur den Footer)
      [["github:steffkes/competitions-layer#competitions-template", { install: true }]],
  runtimeConfig: {
    // Airtable-Tabelle „Interessenten“ für das Formular, gemeinsam mit Eskalation Frankfurt und Essen
    interest: {
      base: "appNZZJx2wyLsROCg",
      table: "tblkn6qNqYB98nImM",
    },
  },
  modules: ["@nuxtjs/plausible"],
  plausible: {
    domain: new URL(event.url).hostname.replace(/^www\./, ""),
  },
});
