<!-- Interessenten-Formular („Sagt mir Bescheid“): Name, Feuerwehr / Wache, Handynummer.
     Geht an /api/interest (server/api/interest.post.ts) und landet in Airtable, dort steht
     auch die Seite, von der es kam. Unter /en erscheint es auf Englisch.
     Props: event (Pflicht, aus useEvent), subline, texte, farbe

     Anpassen, von leicht zu schwer:
     1. Texte:  :texte="{ dankeTitel: '…' }" ersetzt einzelne Texte, die Schlüssel stehen unten
     2. Farbe:  farbe="is-primary" für den Kasten nach dem Absenden (Bulma-Klasse, nicht is-dark:
                damit setzt Bulma 1.0.4 dunkle Schrift auf dunklen Grund)
     3. Slot:   #danke ersetzt den ganzen Inhalt dieses Kastens -->
<script setup>
const props = defineProps({
  event: { type: Object, required: true },
  subline: { type: String, default: "" },
  texte: { type: Object, default: () => ({}) },
  farbe: { type: String, default: "is-success" },
});

const englisch = useEnglisch();

const vorgaben = {
  de: {
    name: "Name",
    namePlatzhalter: "Dein Name",
    wache: "Feuerwehr / Wache",
    wachePlatzhalter: "z.B. FF Musterstadt",
    handy: "Handynummer",
    handyPlatzhalter: "Für WhatsApp",
    senden: "Sagt mir Bescheid, wenn's losgeht!",
    fehler:
      "Das hat leider nicht geklappt. Prüf bitte deine Angaben und versuch es nochmal – oder schreib uns direkt eine E-Mail.",
    dankeTitel: "Danke =) Wir freuen uns, dass du dich freust!",
    danke: "Wir melden uns, sobald es etwas Neues gibt zu", // dahinter: Name · subline
    fragen:
      "Bei Fragen, Ideen bzw. Anregungen: meld dich einfach jederzeit bei uns.",
    teilen: "Schick's an deine Wache",
  },
  en: {
    name: "Name",
    namePlatzhalter: "Your name",
    wache: "Fire brigade / station",
    wachePlatzhalter: "e.g. FF Musterstadt",
    handy: "Mobile number",
    handyPlatzhalter: "For WhatsApp",
    senden: "Let me know when it starts!",
    fehler:
      "That didn't work. Please check your details and try again – or just email us.",
    dankeTitel: "Thanks =) We're glad you're excited!",
    danke: "We'll be in touch as soon as there's news about",
    fragen: "Questions, ideas or suggestions: just get in touch any time.",
    teilen: "Send it to your station",
  },
};

const t = computed(() => ({
  teilenText: props.event.description, // WhatsApp-Nachricht, dahinter die Adresse der Seite
  ...vorgaben[englisch.value ? "en" : "de"],
  ...props.texte,
}));

const titel = computed(() =>
  [props.event.name, props.subline].filter(Boolean).join(" · "),
);
const teilenLink = computed(
  () =>
    "https://wa.me/?text=" +
    encodeURIComponent(t.value.teilenText + " " + props.event.url),
);

const name = ref("");
const phone = ref("");
const origin = ref("");
const website = ref(""); // honeypot

const isLoading = ref(false);
const isSent = ref(false);
const hasError = ref(false);

async function submit() {
  isLoading.value = true;
  hasError.value = false;
  try {
    await $fetch("/api/interest", {
      method: "POST",
      body: {
        name: name.value,
        phone: phone.value,
        origin: origin.value,
        website: website.value,
      },
    });
    isSent.value = true;
  } catch {
    hasError.value = true;
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div v-if="isSent" class="notification" :class="farbe">
    <slot name="danke">
      <p>
        <strong>{{ t.dankeTitel }}</strong> {{ t.danke }} {{ titel }}.
      </p>

      <p class="mt-4">{{ t.fragen }}</p>

      <p class="mt-4">
        <a
          class="button is-inverted"
          :class="farbe"
          :href="teilenLink"
          target="_blank"
          rel="noopener"
          >{{ t.teilen }}</a
        >
      </p>
    </slot>
  </div>

  <form v-else @submit.prevent="submit">
    <div v-if="hasError" class="notification is-danger is-light">
      {{ t.fehler }}
    </div>

    <div style="position: absolute; left: -10000px" aria-hidden="true">
      <label>
        Website
        <input v-model="website" type="text" tabindex="-1" autocomplete="off" />
      </label>
    </div>

    <div class="columns">
      <div class="column">
        <div class="field">
          <label class="label" for="interest-name">{{ t.name }} *</label>
          <div class="control">
            <input
              id="interest-name"
              v-model="name"
              type="text"
              class="input"
              :placeholder="t.namePlatzhalter"
              autocomplete="name"
              required
              :disabled="isLoading"
            />
          </div>
        </div>

        <div class="field">
          <label class="label" for="interest-origin">{{ t.wache }} *</label>
          <div class="control">
            <input
              id="interest-origin"
              v-model="origin"
              type="text"
              class="input"
              :placeholder="t.wachePlatzhalter"
              autocomplete="organization"
              required
              :disabled="isLoading"
            />
          </div>
        </div>
      </div>
      <div class="column">
        <div class="field">
          <label class="label" for="interest-phone">{{ t.handy }} *</label>
          <div class="control">
            <input
              id="interest-phone"
              v-model="phone"
              type="tel"
              class="input"
              :placeholder="t.handyPlatzhalter"
              autocomplete="tel"
              required
              :disabled="isLoading"
            />
          </div>
        </div>

        <div class="field">
          <!-- leere Beschriftung: Button am Desktop auf Höhe des Eingabefelds daneben -->
          <span class="label is-hidden-mobile" aria-hidden="true">&nbsp;</span>
          <button
            type="submit"
            class="button is-primary is-fullwidth"
            :class="{ 'is-loading': isLoading }"
          >
            {{ t.senden }}
          </button>
        </div>
      </div>
    </div>
  </form>
</template>
