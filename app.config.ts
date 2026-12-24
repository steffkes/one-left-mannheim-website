// Was One Left Mannheim anders macht als die Vorgaben im Competitions-Layer
// (app.config.ts in github:steffkes/competitions-layer, Branch competitions-template).
export default defineAppConfig({
  competition: {
    hero: {
      // Turm neben dem Logo: mobil rechts davon (Zoom dazu in app.vue), Desktop links davon
      position: { mobil: "0% 0%", desktop: "65% 50%" },
      // Schwarzes Logo auf hellem Himmel, braucht keinen Verlauf
      verlauf: { mobil: false, desktop: false },
      schrift: { mobil: "dunkel", desktop: "dunkel" },
    },

    navigation: [
      { to: "/", label: "Startseite" },
      { to: "/regeln", label: "Regeln" },
    ],

    og: {
      imageAlt:
        "Der gläserne Victoria-Turm in Mannheim bei Sonnenaufgang, daneben der Hauptbahnhof",
    },
  },
});
