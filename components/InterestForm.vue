<script setup>
const { event, subline } = await useEvent();

const name = ref("");
const phone = ref("");
const origin = ref("");
const website = ref(""); // honeypot

const isLoading = ref(false);
const isSent = ref(false);
const hasError = ref(false);

async function contactForm() {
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
  <div v-if="isSent" class="notification is-dark">
    <p>
      <strong>Danke, du stehst auf der Liste.</strong> Wir melden uns, sobald es
      etwas Neues gibt zu {{ event.name }} · {{ subline }}.
    </p>

    <p class="mt-4">
      Bei Fragen, Ideen bzw. Anregungen: meld dich einfach jederzeit bei uns.
    </p>

    <p class="mt-4">
      <a
        class="button is-white"
        :href="
          'https://wa.me/?text=' +
          encodeURIComponent(event.description + ' ' + event.url)
        "
        target="_blank"
        rel="noopener"
        >Schick's an deine Wache</a
      >
    </p>
  </div>

  <form v-else @submit.prevent="contactForm">
    <div v-if="hasError" class="notification is-danger is-light">
      Das hat leider nicht geklappt. Prüf bitte deine Angaben und versuch es
      nochmal – oder schreib uns direkt eine E-Mail.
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
          <label class="label" for="interest-name">Name *</label>
          <div class="control">
            <input
              id="interest-name"
              v-model="name"
              type="text"
              class="input"
              placeholder="Dein Name"
              autocomplete="name"
              required
              :disabled="isLoading"
            />
          </div>
        </div>

        <div class="field">
          <label class="label" for="interest-origin">Feuerwehr / Wache *</label>
          <div class="control">
            <input
              id="interest-origin"
              v-model="origin"
              type="text"
              class="input"
              placeholder="z.B. FF Musterstadt"
              required
              :disabled="isLoading"
            />
          </div>
        </div>
      </div>
      <div class="column">
        <div class="field">
          <label class="label" for="interest-phone">Handynummer *</label>
          <div class="control">
            <input
              id="interest-phone"
              v-model="phone"
              type="tel"
              class="input"
              placeholder="Für WhatsApp"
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
            :class="{
              'is-loading': isLoading,
            }"
          >
            Sagt mir Bescheid, wenn's losgeht!
          </button>
        </div>
      </div>
    </div>
  </form>
</template>
