// Was One Left Mannheim anders macht als die Vorgaben im Competitions-Layer
// (app.config.ts in github:steffkes/competitions-layer, Branch competitions-template).
export default defineAppConfig({
  competition: {
    hero: {
      // Mobil weiter oben, damit die Turmspitze im Bild bleibt
      position: { mobil: "50% 30%", desktop: "50% 50%" },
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
