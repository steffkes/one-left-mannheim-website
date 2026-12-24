// "Shrinking intervals": a new round starts every `ersterTakt` minutes; for
// each full hour after the start the interval gets `kuerzerProStunde` minutes
// shorter (hour 0 = 30, hour 1 = 28, ... hour 10 = 10).
//
// - Hours count by clock time from the start, not by the number of rounds.
// - Each gap uses the interval of the hour in which it begins, even if it
//   crosses into the next hour (e.g. 11:56 -> 12:24 is still 28 min).
// - The interval never goes below `minTakt`: from then on it stays there and
//   the race goes on until only one is left. There is no end time, so the plan
//   is cut off after `stunden` hours.
// - Without a `minTakt` the plan stops when the interval would reach 0.
//
// Returns one entry per round: { runde, start, takt, stunde } with `start`
// in minutes after the start of the first round.
export function rundenplan({
  ersterTakt = 30,
  kuerzerProStunde = 2,
  minTakt = 0,
  stunden = 24,
} = {}) {
  const runden = [];
  let start = 0;

  while (start < stunden * 60) {
    const stunde = Math.floor(start / 60);
    const takt = Math.max(ersterTakt - kuerzerProStunde * stunde, minTakt);
    if (takt <= 0) break;
    runden.push({ runde: runden.length + 1, start, takt, stunde });
    start += takt;
  }

  return runden;
}

// One row per hour: interval, rounds starting in that hour, first round
export function stundenplan(optionen) {
  const stunden = [];
  for (const r of rundenplan(optionen)) {
    const s = stunden[r.stunde];
    if (s) {
      s.runden += 1;
    } else {
      stunden[r.stunde] = {
        stunde: r.stunde,
        takt: r.takt,
        runden: 1,
        ersteRunde: r.runde,
        ab: r.start,
      };
    }
  }
  return stunden;
}

// minutes -> "h:mm"
export function dauer(minuten) {
  const h = Math.floor(minuten / 60);
  const m = minuten % 60;
  return h + ":" + String(m).padStart(2, "0");
}

// minutes after a start of "HH:MM" -> "HH:MM" (wraps after midnight)
export function uhrzeit(start, minuten) {
  const [h, m] = start.split(":").map(Number);
  const t = (h * 60 + m + minuten) % (24 * 60);
  return (
    String(Math.floor(t / 60)).padStart(2, "0") +
    ":" +
    String(t % 60).padStart(2, "0")
  );
}
