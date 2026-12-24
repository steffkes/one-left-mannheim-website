# One Left Mannheim – Website

Nuxt-Seite auf Basis des [Competitions-Layers](https://github.com/steffkes/competitions-layer) (Branch `competitions-template`):
Gerüst, Navigation, Footer und gemeinsame Bausteine kommen von dort, Abweichungen stehen in `app.config.ts` und `app.vue`.

- `event.js`: Eckdaten (schema.org), Strecke (27 Etagen, 527 Stufen) und Takt (30 min, 2 min kürzer pro Stunde)
- `utils/takt.js`: Rundenplan nach den "Shrinking Intervals"-Regeln
- `components/StreckeDiagramm.vue`: das Zeichen mit der Runde drumherum
- Schrift: Barlow Condensed, lokal in `public/fonts/` (kein Google-Fonts-Abruf)
- `public/images/logo.svg`: das 1-L-Zeichen (300 × 500, Treppenhäuser 60, Balken 40, Lücken 18) mit Schriftzug, für die Bild-Spalte

```bash
docker compose up app   # http://localhost:7500
```

## Formular in den Layer verschieben

`InterestForm` ist so gebaut, dass es ohne Änderung umziehen kann:

1. `components/InterestForm.vue` und `server/api/interest.post.ts` unter gleichem Pfad in den Layer legen und hier löschen
   (eine gleichnamige Datei im Projekt verdeckt sonst die des Layers).
2. `airtable` und `zod` aus der `package.json` hier in die des Layers übernehmen.
3. `runtimeConfig.interest` bleibt im Projekt, ebenso `AIRTABLE_API_KEY` in der Umgebung.
