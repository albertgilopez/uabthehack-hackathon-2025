<script>
import PopUpForm from './PopUpForm.vue';

export default {
  components: {
    PopUpForm,
  },
  data() {
    return {
      form: {
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        password: '',
        confirmPassword: '',
        linkedin: '',
        instagram: '',
        twitter: '',
        position: '',
        institution: '',
        niu: '',
        profile: '',
        cv: null,
        diet: '',
        allergies: '',
        otherDiet: '',
        needs: '',
        emergencyName: '',
        emergencyPhone: '',
        team: false,
        otherInfo: '',
        photoRelease: false,
        privacy: false,
      },
      positions: [
        'Estudiant de grau',
        'Estudiant de màster',
        'Estudiant de doctorat',
        'Estudiant de postgrau',
        'Professor',
        'Investigador industrial',
        'Desenvolupador industrial',
        'Enginyer industrial',
        'Altre...',
      ],
      profiles: [
        'Programador, expert en llenguatges de programació amb sòlida formació en desenvolupament de programari i sistemes informàtics',
        "Enginyer químic, domini de processos químics i principis d'enginyeria",
        "Especialista en ciutats intel·ligents, expert en integració de tecnologia i gestió urbana",
        "Científic de dades, hàbil en descobrir informació valuosa de conjunts de dades complexes",
        "Expert en telecomunicacions, competent en infraestructura i tecnologia de connectivitat",
        "Gestió aeronàutica, experiència en gestió i optimització de processos logístics",
        "Especialista en Intel·ligència Artificial, innovant amb IA per resoldre problemes complexos",
        "Màrqueting, presento els productes com Steve Jobs",
        "Disseny/creatiu, sempre he estat bo veient les coses des d'una altra perspectiva",
        "Líder, sé com ajuntar les peces per tenir el millor projecte",
      ],
      diets: [
        'Cap',
        'Al·lèrgies',
        'Sense gluten',
        'Kosher',
        'Vegetarià',
        'Vegà',
        'Halal',
        'Altre...',
      ],
      errors: {},
      popup: {
        show: false,
        message: '',
        success: false,
      }
    };
  },
  methods: {
    handleFileUpload(e) {
      this.form.cv = e.target.files[0];
    },
    validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
    },
    validatePhone(phone) {
      const re = /^\+\d{1,3}\d{7,12}$/;
      return re.test(phone);
    },
    submitForm() {
      this.errors = {};

      if (!this.form.firstName) this.errors.firstName = 'Nom obligatori';
      if (!this.form.lastName) this.errors.lastName = 'Cognom(s) obligatori';
      if (!this.form.email) this.errors.email = 'Correu electrònic obligatori';
      else if (!this.validateEmail(this.form.email)) this.errors.email = 'Correu electrònic invàlid';

      if (!this.form.password) this.errors.password = 'Contrasenya obligatòria';
      else if (this.form.password.length < 8) this.errors.password = 'Ha de tenir almenys 8 caràcters';

      if (!this.form.confirmPassword) this.errors.confirmPassword = 'Confirma la contrasenya';
      else if (this.form.password !== this.form.confirmPassword) this.errors.confirmPassword = 'Les contrasenyes no coincideixen';

      if (!this.form.phone) this.errors.phone = 'Telèfon obligatòri';
      else if (!this.validatePhone(this.form.phone)) this.errors.phone = 'Número invàlid (ex: +34 ...)';

      if (!this.form.position) this.errors.position = 'Selecciona la posició';
      if (!this.form.institution) this.errors.institution = 'Institució obligatòria';
      if (!this.form.profile) this.errors.profile = 'Perfil obligatori';

      if (!this.form.cv) this.errors.cv = 'Cal pujar el CV';

      if (!this.form.diet) this.errors.diet = 'Selecciona una opció';
      if (this.form.diet.toLowerCase() === 'al·lèrgies' && !this.form.allergies) this.errors.allergies = 'Si us plau, especifica les al·lèrgies'
      if (this.form.diet.toLowerCase() === 'altre...' && !this.form.otherDiet) this.errors.otherDiet = 'Si us plau, especifica la dieta'

      if (!this.form.emergencyName) this.errors.emergencyName = 'Nom del contacte obligatori';
      if (!this.form.emergencyPhone) this.errors.emergencyPhone = "Telèfon d'emergència obligatori";
      else if (!this.validatePhone(this.form.emergencyPhone)) this.errors.emergencyPhone = 'Número invàlid (ex: +34 ...)';

      if (!this.form.team) this.errors.team = 'Has de confirmar que has entès la informació dels equips';
      if (!this.form.photoRelease) this.errors.photoRelease = "Cal acceptar el permís d'ús d'imatge";
      if (!this.form.privacy) this.errors.privacy = "Cal acceptar la política de privacitat";

      if (Object.keys(this.errors).length === 0) {
        this.showPopup('Formulari enviat correctament!', true);

        setTimeout(() => {
          this.$router.push('/');
        }, 3000);
      } else {
        this.showPopup('Hi ha camps incomplets o invàlids. Revisa el formulari.', false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    showPopup(message, success) {
      this.popup.show = true;
      this.popup.message = message;
      this.popup.success = success;

      setTimeout(() => {
        this.popup.show = false;
      }, 3000);
    },
  },
};
</script>

<template>
  <PopUpForm :show="popup.show" :message="popup.message" :success="popup.success" />
  <form @submit.prevent="submitForm"
    class="max-w-2xl mx-auto bg-[#222] rounded-xl shadow-lg p-8 mt-8 text-[--text-color]">
    <h2 class="text-2xl font-bold mb-4 text-[--primary-color]">INFORMACIÓ BÀSICA</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label class="block font-semibold" for="firstName">Nom *</label>
        <input v-model="form.firstName" id="firstName" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none focus:ring-2 focus:ring-[--primary-color]" />
        <span class="text-[14px] text-semantic-error" v-if="errors.firstName">{{ errors.firstName }}</span>
      </div>
      <div>
        <label class="block font-semibold" for="lastName">Cognom(s) *</label>
        <input v-model="form.lastName" id="lastName" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none focus:ring-2 focus:ring-[--primary-color]" />
        <span class="text-[14px] text-semantic-error" v-if="errors.lastName">{{ errors.lastName }}</span>
      </div>
      <div class="md:col-span-2">
        <label class="block font-semibold" for="email">Correu electrònic *</label>
        <input v-model="form.email" type="email" id="email" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none focus:ring-2 focus:ring-[--primary-color]">
        <span class="text-[14px] text-semantic-error" v-if="errors.email">{{ errors.email }}</span>
      </div>
      <div>
        <label for="password" class="block font-semibold">Contrasenya *</label>
        <input v-model="form.password" type="password" id="password" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none focus:ring-2 focus:ring-[--primary-color]">
        <span class="text-[14px] text-semantic-error" v-if="errors.password">{{ errors.password }}</span>
      </div>
      <div>
        <label for="confirm-password" class="block font-semibold">Confirma la contrasenya *</label>
        <input v-model="form.confirmPassword" type="password" id="confirm-password" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none focus:ring-2 focus:ring-[--primary-color]">
        <span class="text-[14px] text-semantic-error" v-if="errors.confirmPassword">{{ errors.confirmPassword }}</span>
      </div>
      <div class="md:col-span-2">
        <label class="block font-semibold" for="phone">Número de telèfon *</label>
        <p class="text-xs mb-1">Només s'utilitzarà en cas d'emergència. Si us plau, inclou el codi d'àrea (ex. +34)</p>
        <input v-model="form.phone" id="phone" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none focus:ring-2 focus:ring-[--primary-color]" />
        <span class="text-[14px] text-semantic-error" v-if="errors.phone">{{ errors.phone }}</span>
      </div>
      <div>
        <label class="block font-semibold" for="linkedin">Enllaç de Linkedin</label>
        <p class="text-xs mb-1">Utilitzarem el teu nom d'usuari per interactuar amb tu o mencionar-te durant
          l'esdeveniment.</p>
        <input v-model="form.linkedin" id="linkedin"
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
      </div>
      <div>
        <label class="block font-semibold" for="instagram">Usuari d'Instagram</label>
        <p class="text-xs mb-1">Utilitzarem el teu nom d'usuari per interactuar amb tu o mencionar-te durant
          l'esdeveniment.</p>
        <input v-model="form.instagram" id="instagram"
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
      </div>
      <div>
        <label class="block font-semibold" for="twitter">Usuari de Twitter</label>
        <p class="text-xs mb-1">Utilitzarem el teu nom d'usuari per interactuar amb tu o mencionar-te durant
          l'esdeveniment.</p>
        <input v-model="form.twitter" id="twitter"
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
      </div>
      <div class="md:col-span-2">
        <label class="block font-semibold" for="position">Posició actual *</label>
        <select v-model="form.position" id="position" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none">
          <option value="" disabled>Selecciona una opció</option>
          <option v-for="pos in positions" :key="pos" :value="pos">{{ pos }}</option>
        </select>
        <span class="text-[14px] text-semantic-error" v-if="errors.position">{{ errors.position }}</span>
      </div>
      <div class="md:col-span-2">
        <label class="block font-semibold" for="institution">Nom de la institució *</label>
        <input v-model="form.institution" id="institution" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
        <p class="text-xs">Nom de la universitat/afiliació professional</p>
        <span class="text-[14px] text-semantic-error" v-if="errors.institution">{{ errors.institution }}</span>
      </div>
      <div>
        <label class="block font-semibold" for="niu">NIU</label>
        <input v-model="form.niu" id="niu"
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
        <p class="text-xs">Número d'identificació com a estudiant de la Universitat Autònoma de Barcelona</p>
      </div>
      <div class="md:col-span-2">
        <label class="block font-semibold" for="profile">Si us plau, especifica amb quin perfil t'identifiques més
          *</label>
        <select v-model="form.profile" id="profile"
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none">
          <option value="" disabled>Selecciona una opció</option>
          <option v-for="p in profiles" :key="p" :value="p">{{ p }}</option>
        </select>
        <span class="text-[14px] text-semantic-error" v-if="errors.profile">{{ errors.profile }}</span>
      </div>
      <div class="md:col-span-2">
        <label class="block font-semibold" for="cv">Si us plau, puja el teu CV *</label>
        <input type="file" id="cv" @change="handleFileUpload" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
        <span class="text-[14px] text-semantic-error" v-if="errors.cv">{{ errors.cv }}</span>
      </div>
    </div>

    <!-- Section 3: Diet Information -->
    <h2 class="text-2xl font-bold mt-8 mb-4 text-[--primary-color]">INFORMACIÓ DIETÈTICA</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="md:col-span-2">
        <label class="block font-semibold" for="diet">Requisits dietètics *</label>
        <select v-model="form.diet" id="diet" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none">
          <option value="" disabled>Seleciona una opció</option>
          <option v-for="d in diets" :key="d" :value="d">{{ d }}</option>
        </select>
        <span class="text-[14px] text-semantic-error" v-if="errors.diet">{{ errors.diet }}</span>
      </div>
      <div v-if="form.diet === 'Al·lèrgies'">
        <label class="block font-semibold" for="allergies">Si has seleccionat al·lèrgies, si us plau especifica-les a
          continuació</label>
        <input v-model="form.allergies" id="allergies"
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
      </div>
      <div v-if="form.diet === 'Altre...'">
        <label class="block font-semibold" for="otherDiet">Si has seleccionat altre, si us plau especifica</label>
        <input v-model="form.otherDiet" id="otherDiet"
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
      </div>
    </div>

    <!-- Section 4: Emergency Information -->
    <h2 class="text-2xl font-bold mt-8 mb-4 text-[--primary-color]">INFORMACIÓ D'EMERGÈNCIA</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="md:col-span-2">
        <label class="block font-semibold" for="needs">Tens alguna necessitat especial o suport que requereixi
          adaptació?</label>
        <input v-model="form.needs" id="needs"
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
      </div>
      <div>
        <label class="block font-semibold" for="emergencyName">Nom del contacte d'emergència *</label>
        <input v-model="form.emergencyName" id="emergencyName" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
        <span class="text-[14px] text-semantic-error" v-if="errors.emergencyName">{{ errors.emergencyName }}</span>
      </div>
      <div>
        <label class="block font-semibold" for="emergencyPhone">Número de telèfon d'emergència *</label>
        <input v-model="form.emergencyPhone" id="emergencyPhone" required
          class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none" />
        <p class="text-xs mt-1">Si us plau, inclou el codi d'àrea (ex. +34)</p>
        <span class="text-[14px] text-semantic-error" v-if="errors.emergencyPhone">{{ errors.emergencyPhone }}</span>
      </div>
    </div>

    <!-- Section 5: Other Information -->
    <h2 class="text-2xl font-bold mt-8 mb-4 text-[--primary-color]">ALTRA INFORMACIÓ</h2>
    <div class="mb-4">
      <label class="block font-semibold">Equips *</label>
      <div class="flex items-center gap-2">
        <input type="checkbox" v-model="form.team" id="team" class="accent-[--primary-color]" required />
        <label for="team" class="text-sm">Tinguis o no equip, els equips s'assignaran al començament de l'esdeveniment,
          així que no cal que et preocupis. <span class="font-bold"> Ho he entès!</span></label>
      </div>
      <span class="text-[14px] text-semantic-error" v-if="errors.team">{{ errors.team }}</span>
    </div>
    <div class="mb-4">
      <label class="block font-semibold" for="otherInfo">Hi ha alguna cosa més que hauríem de saber sobre tu?</label>
      <textarea v-model="form.otherInfo" id="otherInfo" rows="2"
        class="w-full rounded p-2 bg-[#333] border border-[#444] focus:outline-none"></textarea>
    </div>
    <div class="mb-4">
      <label class="block font-semibold">Permís d'ús d'imatge *</label>
      <div class="flex items-center gap-2">
        <input type="checkbox" v-model="form.photoRelease" id="photoRelease" class="accent-[--primary-color]"
          required />
        <label for="photoRelease" class="text-sm text-justify">
          Entenc i accepto que puc ser gravat en vídeo, àudio, entrevistat i/o fotografiat durant el Hackathon UAB en
          qualsevol moment per la Universitat Autònoma de Barcelona (UAB) i per altres participants i individus
          ('tercers') que poden o no estar afiliats a l'esdeveniment, inclosos els mitjans de comunicació. Concedeixo a
          la UAB i a tercers la llicència sense restriccions, mundial i lliure de regalies per utilitzar, explotar
          comercialment, produir, reproduir, distribuir, transmetre, publicar, executar, mostrar, transmetre i exhibir
          en qualsevol mitjà conegut o per desenvolupar per a qualsevol propòsit el meu nom, imatge, semblança, veu,
          textos, publicacions i qualsevol declaració en la seva totalitat o en part gravada durant l'esdeveniment en
          qualsevol moment. Accepto que no tinc dret d'inspecció o aprovació, i no es donarà compensació per la
          llicència i drets anteriors. Reconec que he llegit aquest acord, entenc completament els seus termes i accepto
          aquesta cessió de drets d'imatge lliure i voluntàriament.
        </label>
      </div>
      <span class="text-[14px] text-semantic-error" v-if="errors.photoRelease">{{ errors.photoRelease }}</span>
    </div>
    <div class="mb-4">
      <label class="block font-semibold">Política de privacitat *</label>
      <div class="flex items-center gap-2">
        <input type="checkbox" v-model="form.privacy" id="privacy" class="accent-[--primary-color]" required />
        <label for="privacy" class="text-sm text-justify">
          D'acord amb el Reglament UE 2016/679 del Parlament Europeu i del Consell del 27 d'abril de 2016 relatiu a la
          protecció de les persones físiques pel que fa al tractament de dades personals i a la lliure circulació
          d'aquestes dades i pel qual es deroga la Directiva 95/46/CE (Reglament General de Protecció de Dades) RGPD, el
          responsable del tractament és la UAB. Les teves dades no seran cedides a tercers, llevat d'obligació legal. A
          més, les dades han estat recollides per la persona interessada en l'activitat. La legitimitat legal es basa en
          el consentiment de l'interessat. Els interessats tenen dret a accedir, rectificar i eliminar les dades, així
          com altres drets, indicats en la informació addicional, que poden exercir en la direcció de l'empresa o el
          nostre DPO: premsa.enginyeria@uab.cat Reconec que he llegit aquest acord, entenc completament els seus termes
          i accepto aquesta política de privacitat.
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
