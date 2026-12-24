# One Left Mannheim – Website

Nuxt-Seite auf Basis des [Competitions-Layers](https://github.com/steffkes/competitions-layer) (Branch `competitions-template`):
Gerüst, Navigation, Footer und gemeinsame Bausteine kommen von dort, Abweichungen stehen in `app.config.ts` und `app.vue`.

- `event.js`: Eckdaten (schema.org), Strecke (27 Etagen, 527 Stufen) und Takt (30 min, 2 min kürzer pro Stunde)
- `utils/takt.js`: Rundenplan nach den "Shrinking Intervals"-Regeln
- `components/OneLeftMark.vue`: das 1-L-Zeichen (300 × 500, Treppenhäuser 60, Balken 40, Lücken 18); `levels` = Nachtversion mit 27 Etagen
- `components/StreckeDiagramm.vue`: das Zeichen mit der Runde drumherum
- Schrift: Barlow Condensed, lokal in `public/fonts/` (kein Google-Fonts-Abruf)
- `public/images/logo.svg`: Zeichen und Schriftzug für die Bild-Spalte

```bash
docker compose up app   # http://localhost:7500
```
