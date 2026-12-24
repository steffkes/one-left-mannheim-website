// schema.org data, also rendered as JSON-LD on every page
export const event = {
  "@context": "https://schema.org",
  "@type": "SportsEvent",
  url: "https://www.one-left-mannheim.de",
  name: "One Left Mannheim",
  // startDate: folgt
  description:
    "Der Treppenlauf, bei dem am Ende nur eine:r übrig bleibt: 27 Etagen, 527 Stufen, Runde um Runde im Victoria-Turm Mannheim. Und jede Stunde wird der Takt kürzer.",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: "Victoria-Turm Mannheim",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Am Victoria-Turm 2",
      postalCode: "68163",
      addressLocality: "Mannheim",
      addressRegion: "BW",
      addressCountry: "DE",
    },
  },
  organizer: {
    "@type": "Person",
    name: "Stefan Matheis",
    email: "mailto:stefan.matheis@one-left-mannheim.de",
    telephone: "+49 160 970 48 114",
  },
  image: ["https://www.one-left-mannheim.de/og.jpg"],
};

// shown below the event name, not part of the schema.org data
export const subline = "Last One Standing";

// the course: one round = left staircase up, across the top, right
// staircase down, back to the start
export const strecke = {
  etagen: 27,
  stufen: 527,
};

// shrinking intervals, see utils/takt.js
export const takt = {
  ersterTakt: 30, // minutes
  kuerzerProStunde: 2, // minutes
  // only for the chart on the site: it shows the hours down to this interval,
  // the race itself keeps getting faster
  grafikBis: 10, // minutes
};
