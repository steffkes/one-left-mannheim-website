# One Left Mannheim – Website

Nuxt 3 + Bulma 1, Startseite und Regeln plus Formular (landet in Airtable, auch lokal). Gemeinsame Basis ist der
[Competitions-Layer](https://github.com/steffkes/competitions-layer), Anleitung in dessen README (Branch `competitions-template`).
Das Vorschaubild `public/og.jpg` entsteht nach den Vorgaben im README des Layers, Abschnitt „Vorschaubild“.
Dev-Server nur über Docker: `docker compose up app`, der Port steht in der `docker-compose.yml`. Kein npm/node auf dem Host.

## Grundregeln fürs Bauen

1. **Komponente vor Eigenbau.** Vor neuem Markup erst nachsehen, was es schon gibt: im Projekt, im Layer und in den
   Schwesterseiten (vor allem Eskalation Frankfurt). Passt etwas fast, um eine Prop erweitern statt eine zweite Version zu bauen.
2. **Bulma vor eigenem CSS.** Eigenes CSS nur, wo Bulma nichts hat, dann `scoped`. Die Seite ist schwarz-weiß: Farbe über
   `--marke` bzw. `--bulma-primary` (`app.vue`), nicht als fester Wert, sonst ist sie im Dark Mode unsichtbar.
3. **Daten an einer Stelle.** Name, Ort, Kontakt, Strecke und Takt stehen in `event.js`. Seiten wiederholen das nicht von Hand.
4. **Texte** folgen dem Styleguide `../../eskalation-frankfurt/styleguide-kommunikation.md`.

## Mobil zuerst

90–95 % der Besuche kommen vom Handy. Jede Änderung zuerst bei 375 px Breite prüfen (und bei 320 px,
ob nichts seitlich übersteht), dann am Desktop.

## Bilder

Fotos im Inhalt über `<Foto>` aus dem Layer einbinden, nicht als `<img>`. Welche Fassungen ein neues Foto braucht und wie
sie entstehen, steht oben in `Foto.vue`. Hintergrundbilder von `ImageSection` bekommen mobil über `url-mobil` eine kleinere Fassung.
