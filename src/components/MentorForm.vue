<script>
import PopUpForm from './PopUpForm.vue';
export default {
  components: { PopUpForm },
  data() {
    return {
      form: {
        firstName: '',
        lastName: '',
        discord: '',
        linkedin: '',
        institution: '',
        availableDays: {
          saturday: false,
          sunday: false
        },
        saturdayTime: {},
        sundayTime: {},
        diet: '',
        allergies: '',
        otherInfo: '',
        photoRelease: false,
        privacy: false
      },
      saturdayTimeSlots: [
        { value: 'allDay', label: 'Todo el día (incluyendo la noche)' },
        { value: 'allDayNoNight', label: 'Todo el día (sin incluir la noche)' },
        { value: '9to10', label: 'de 9:00 a 10:00h' },
        { value: '10to11', label: 'de 10:00h a 11:00h' },
        { value: '11to12', label: 'de 11:00 a 12:00h' },
        { value: '12to13', label: 'de 12:00 a 13:00h' },
        { value: '13to14', label: 'de 13:00 a 14:00h' },
        { value: '14to15', label: 'de 14:00 a 15:00h' },
        { value: '15to16', label: 'de 15:00 a 16:00h' },
        { value: '16to17', label: 'de 16:00 a 17:00h' },
        { value: '17to18', label: 'de 17:00 a 18:00h' },
        { value: '18to19', label: 'de 18:00 a 19:00h' },
        { value: '19to20', label: 'de 19:00 a 20:00h' },
        { value: '20to21', label: 'de 20:00 a 21:00h' },
        { value: '21to22', label: 'de 21:00 a 22:00h' },
        { value: '22to23', label: 'de 22:00 a 23:00h' },
        { value: '23to24', label: 'de 23:00 a 23:59h' }
      ],
      sundayTimeSlots: [
        { value: '8to9', label: 'de 8:00 a 9:00h' },
        { value: '9to10', label: 'de 9:00 a 10:00h' },
        { value: '10to11', label: 'de 10:00h a 11:00h' },
        { value: '11to12', label: 'de 11:00 a 12:00h' },
        { value: '12to13', label: 'de 12:00 a 13:00h' },
        { value: '13to14', label: 'de 13:00 a 14:00h' },
        { value: '14to15', label: 'de 14:00 a 15:00h' }
      ],
      errors: {},
      popup: {
        show: false,
        message: '',
        success: false
      }
    }
  },
  methods: {
    validateForm() {
      this.errors = {};
      if (!this.form.firstName) this.errors.firstName = 'Nom obligatori';
      if (!this.form.lastName) this.errors.lastName = 'Cognoms obligatoris';
      if (!this.form.discord) this.errors.discord = 'Usuari de Discord obligatori';
      if (!this.form.institution) this.errors.institution = 'Institució obligatòria';
      if (!this.form.availableDays.saturday && !this.form.availableDays.sunday) this.errors.availableDays = 'Selecciona almenys un dia';
      if (this.form.availableDays.saturday && Object.keys(this.form.saturdayTime).length === 0) this.errors.saturdayTime = 'Selecciona almenys una franja horària pel dissabte';
      if (this.form.availableDays.sunday && Object.keys(this.form.sundayTime).length === 0) this.errors.sundayTime = 'Selecciona almenys una franja horària pel diumenge';
      if (!this.form.diet) this.errors.diet = 'Selecciona una opció de dieta';
      if (this.form.diet === 'Al·lèrgies' && !this.form.allergies) this.errors.allergies = 'Si us plau, especifica les al·lèrgies';
      if (!this.form.photoRelease) this.errors.photoRelease = 'Cal acceptar l\'ús d\'imatge';
      if (!this.form.privacy) this.errors.privacy = 'Cal acceptar la política de privacitat';
      return Object.keys(this.errors).length === 0;
    },
    showPopup(message, success) {
      this.popup.show = true;
      this.popup.message = message;
      this.popup.success = success;
      setTimeout(() => {
        this.popup.show = false;
      }, 3000);
    },
    submitForm() {
      if (this.validateForm()) {
        this.showPopup('Formulari enviat correctament!', true);

        setTimeout(() => {
          this.$router.push('/');
        }, 3000);
      } else {
        this.showPopup('Hi ha camps incomplets o invàlids. Revisa el formulari.', false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }
}
</script>

<template>
  <PopUpForm :show="popup.show" :message="popup.message" :success="popup.success" />
  <form @submit.prevent="submitForm"
    class="max-w-2xl mx-auto bg-[#222] rounded-xl shadow-lg p-8 mt-8 text-[--text-color]">
    <h2 class="text-2xl font-bold mb-2 text-[--primary-color]">INFORMACIÓ BÀSICA</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label class="block font-semibold" for="firstName">Nom *</label>
        <input v-model="form.firstName" id="firstName" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none focus:ring-2 focus:ring-[--primary-color]" />
        <span class="text-[14px] text-semantic-error" v-if="errors.firstName">{{ errors.firstName }}</span>
      </div>
      <div>
        <label class="block font-semibold" for="lastName">Cognoms *</label>
        <input v-model="form.lastName" id="lastName" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none focus:ring-2 focus:ring-[--primary-color]" />
        <span class="text-[14px] text-semantic-error" v-if="errors.lastName">{{ errors.lastName }}</span>
      </div>
      <div class="md:col-span-2">
        <label class="block font-semibold" for="discord">Usuari de Discord *</label>
        <input v-model="form.discord" id="discord" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none focus:ring-2 focus:ring-[--primary-color]" />
        <span class="text-[14px] text-semantic-error" v-if="errors.discord">{{ errors.discord }}</span>
        <p class="text-xs mb-1">Uneix-te al canal de Discord del teu repte i al de mentors per estar en contacte amb
          els/les participants, resoldre qualsevol dubte que pugui sorgir i estar al cas de qualsevol incidència o
          novetat durant l'esdeveniment: <a href="https://discord.gg/AsNAyEKv"
            target="_blank">https://discord.gg/AsNAyEKv</a></p>
      </div>
      <div>
        <label class="block font-semibold" for="linkedin">Enllaç de LinkedIn</label>
        <input v-model="form.linkedin" id="linkedin"
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
        <p class="text-xs mb-1">L'utilitzarem per mencionar-te a les xarxes socials abans, durant i després de
          l'esdeveniment.</p>
      </div>
      <div class="md:col-span-2">
        <label class="block font-semibold" for="institution">Institució *</label>
        <input v-model="form.institution" id="institution" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
        <span class="text-[14px] text-semantic-error" v-if="errors.institution">{{ errors.institution }}</span>
        <p class="text-xs">Organització/Universitat/Professional</p>
      </div>
    </div>

    <h2 class="text-2xl font-bold mt-8 mb-2 text-[--primary-color]">DISPONIBILITAT</h2>
    <div class="mb-4">
      <label class="block font-semibold mb-2">Quin(s) dia(es) estaràs disponible? *</label>
      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-2">
          <input type="checkbox" v-model="form.availableDays.saturday" id="saturday" class="accent-[--primary-color]" />
          <label for="saturday">Dissabte 15</label>
        </div>
        <div class="flex items-center gap-2">
          <input type="checkbox" v-model="form.availableDays.sunday" id="sunday" class="accent-[--primary-color]" />
          <label for="sunday">Diumenge 16</label>
        </div>
      </div>
      <span class="text-[14px] text-semantic-error" v-if="errors.availableDays">{{ errors.availableDays }}</span>
    </div>
    <div v-if="form.availableDays.saturday" class="mb-4">
      <label class="block font-semibold mb-2">Selecciona la teva disponibilitat horària pel dissabte 15 *</label>
      <p class="text-xs mb-2">En cas de disponibilitat entre hores no especificades, per exemple, de 16:30 a 17:30,
        marca la casella de 16:00 a 17:00 i comenta-ho a sota a la secció de comentaris.</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div v-for="time in saturdayTimeSlots" :key="time.value" class="flex items-center gap-2">
          <input type="checkbox" v-model="form.saturdayTime[time.value]" :id="'sat-' + time.value"
            class="accent-[--primary-color]" />
          <label :for="'sat-' + time.value">{{ time.label }}</label>
        </div>
      </div>
      <span class="text-[14px] text-semantic-error" v-if="errors.saturdayTime">{{ errors.saturdayTime }}</span>
    </div>
    <div v-if="form.availableDays.sunday" class="mb-4">
      <label class="block font-semibold mb-2">Selecciona la teva disponibilitat horària pel diumenge 16 *</label>
      <p class="text-xs mb-2">En cas de disponibilitat entre hores no especificades, per exemple, de 16:30 a 17:30,
        marca la casella de 16:00 a 17:00 i comenta-ho a sota a la secció de comentaris.</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div v-for="time in sundayTimeSlots" :key="time.value" class="flex items-center gap-2">
          <input type="checkbox" v-model="form.sundayTime[time.value]" :id="'sun-' + time.value"
            class="accent-[--primary-color]" />
          <label :for="'sun-' + time.value">{{ time.label }}</label>
        </div>
      </div>
      <span class="text-[14px] text-semantic-error" v-if="errors.sundayTime">{{ errors.sundayTime }}</span>
    </div>

    <h2 class="text-2xl font-bold mt-8 mb-2 text-[--primary-color]">ALTRA INFORMACIÓ</h2>
    <div class="mb-4">
      <label class="block font-semibold" for="diet">Especifica la dieta i/o preferència alimentària *</label>
      <select v-model="form.diet" id="diet" required
        class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none">
        <option value="" disabled>Selecciona una opció</option>
        <option value="Cap">Cap</option>
        <option value="Al·lèrgies">Al·lèrgies</option>
        <option value="Celíaca">Celíaca</option>
        <option value="Kosher">Kosher</option>
        <option value="Vegetariana">Vegetariana</option>
        <option value="Vegana">Vegana</option>
        <option value="Halal">Halal</option>
        <option value="Sense lactosa">Sense lactosa</option>
        <option value="Altra">Altra…</option>
      </select>
      <span class="text-[14px] text-semantic-error" v-if="errors.diet">{{ errors.diet }}</span>
    </div>
    <div v-if="form.diet === 'Al·lèrgies'" class="mb-4">
      <label class="block font-semibold" for="allergies">Si has seleccionat "al·lèrgies", si us plau especifica-les a
        continuació</label>
      <input v-model="form.allergies" id="allergies"
        class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
      <span class="text-[14px] text-semantic-error" v-if="errors.allergies">{{ errors.allergies }}</span>
    </div>
    <div class="mb-4">
      <label class="block font-semibold" for="otherInfo">Hi ha alguna cosa més que hauríem de saber sobre tu?</label>
      <textarea v-model="form.otherInfo" id="otherInfo" rows="2"
        class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none"></textarea>
    </div>
    <div class="mb-4">
      <label class="block font-semibold">Ús d’imatge *</label>
      <div class="flex items-center gap-2">
        <input type="checkbox" v-model="form.photoRelease" id="photoRelease" required
          class="accent-[--primary-color]" />
        <label for="photoRelease" class="text-sm text-justify">
          Entenc i accepto que puc ser gravat/da en vídeo, enregistrat/da, entrevistat/da i/o fotografiat/da en
          qualsevol moment durant la Hackathon de la UAB per la Universitat Autònoma de Barcelona (UAB) i per altres
          participants i individus ("tercers") que poden o no estar afiliats amb l'esdeveniment, inclosos els mitjans de
          comunicació. Concedeixo a la UAB i a tercers una llicència il·limitada, mundial i lliure de regalies per
          utilitzar, explotar comercialment, produir, reproduir, distribuir, transmetre, publicar, interpretar, exhibir,
          emetre i difondre en qualsevol mitjà existent o que es desenvolupi en el futur, per a qualsevol propòsit, el
          meu nom, imatge, aparença, veu, textos, publicacions i qualsevol declaració, total o parcialment, enregistrada
          durant l'esdeveniment en qualsevol moment. Accepto que no tinc dret d'inspecció o aprovació, i que no se
          m'atorgarà cap compensació per la llicència i drets esmentats. Reconec que he llegit aquest acord, entenc
          completament els seus termes i accepto aquesta cessió de drets d'imatge de manera lliure i voluntària.
        </label>
      </div>
      <span class="text-[14px] text-semantic-error" v-if="errors.photoRelease">{{ errors.photoRelease }}</span>
    </div>
    <div class="mb-4">
      <label class="block font-semibold">Política de privacitat *</label>
      <div class="flex items-center gap-2">
        <input type="checkbox" v-model="form.privacy" id="privacy" required class="accent-[--primary-color]" />
        <label for="privacy" class="text-sm text-justify">
          D'acord amb el Reglament (UE) 2016/679 del Parlament Europeu i del Consell de 27 d'abril de 2016, relatiu a la
          protecció de les persones físiques pel que fa al tractament de dades personals i a la lliure circulació
          d'aquestes dades, que deroga la Directiva 95/46/CE (Reglament General de Protecció de Dades – RGPD), el
          responsable del tractament de les dades és la UAB. Les teves dades no seran transferides a tercers, excepte
          obligació legal. A més, les dades han estat proporcionades per la persona interessada en l'activitat. La base
          legal per al tractament es fonamenta en el consentiment de l'interessat. Les persones interessades tenen dret
          a accedir, rectificar i suprimir les seves dades, així com altres drets indicats a la informació addicional,
          que poden exercir dirigint-se a l'entitat responsable o al nostre Delegat de Protecció de Dades (DPO) a:
          premsa.enginyeria@uab.cat.
          <br><br>
          Reconec que he llegit aquest acord, entenc completament els seus termes i accepto aquesta cessió de drets.
        </label>
      </div>
      <span class="text-[14px] text-semantic-error" v-if="errors.privacy">{{ errors.privacy }}</span>
    </div>
    <button type="submit"
      class="w-full mt-6 py-3 rounded bg-primary hover:opacity-90 cursor-pointer text-white font-bold text-lg transition">
      Enviar
    </button>
  </form>
</template>
