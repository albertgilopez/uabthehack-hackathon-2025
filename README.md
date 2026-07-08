# UAB THE HACK

Aquest projecte és una aplicació web desenvolupada amb **Vue** i **Vite**, amb suport multilingüe gestionat amb **ParaglideJS**. Aquest README explica com posar-lo en marxa, configurar-lo i afegir traduccions fàcilment.

---

## Requisits previs

Abans de començar, assegureu-vos de tenir instal·lat:

* [NodeJS](https://nodejs.org/en/download/) (versió recomanada: 23+)
* [VSCode](https://code.visualstudio.com/Download)
* [Sherlock Extension for VSCode](https://marketplace.visualstudio.com/items?itemName=inlang.vs-code-extension) (per gestionar traduccions)
* [TailwindCSS](https://tailwindcss.com/) (Framework per donar estil)

---

## Instal·lació de dependències

Cloneu el repositori i instal·leu les dependències:

```bash
git clone https://github.com/NIU1668991/UAB-THE-HACK.git
cd UAB-THE-HACK o <NOM-DEL-PROJECTE>
npm install
```

---

## Mode de desenvolupament

Per executar el projecte amb recàrrega automàtica:

```bash
npm run dev
```

El servidor local normalment estarà disponible a:

```arduino
http://localhost:5173
```

---

## Compilació per producció

Per generar la versió optimitzada (producció):

```bash
npm run build
```

Els fitxers es crearan dins la carpeta `dist/`.

---

## Previsualització de producció

Per veure la versió final:

```bash
npm run preview
```

Això iniciarà un servidor local que servirà els fitxers de `dist/`.

---

## Configuració de la web

La configuració principal es troba a `src/config/`.

### `config.ts`

Conté informació rellevant de la web:

```ts
export const config = {
  startDate: '2025-11-08T10:00:00',
  endDate: '2025-11-09T15:00:00',
  contacts: [
    { name: 'Nom', phone: '+34 123 45 67 89', email: 'email@gmail.com', linkedin: 'linkedin-link' },
    // Afegiu més contactes si cal
  ],
  sponsors: [
    { name: 'Perplexity', image: '/images/perplexity_logo.avif', link: 'https://www.perplexity.ai/' },
    // Afegiu més sponsors
  ],
  partners: [
    { name: 'BonArea', image: '/images/bonarea_logo.webp', link: 'https://www.bonarea.com/ca/' },
    // Afegiu més partners
  ],
  gallery: [
    {
      title: m.photographs_of_the_mond_year_edition({month: m.may(), year: '2024'}),
      image: "/images/gallery_may_2024.webp",
      alt: "UAB THE HACK! Magic Datathon Maig 2024",
      link: "https://photos.app.goo.gl/m14ApSywdjjr2xPL6"
    },
  ]
}
```

> [!Important] 
>`startDate` i `endDate` han de seguir el format `YYYY-MM-DDTHH:mm:ss`. Les imatges han d’estar dins de `public/images`.

>[!NOTE]
> Si voleu seguir tot un mateix format en la galeria, canvieu tot al que pertany i el títol només canvieu el valor de la clau `month` i `year` pel corresponent.

---

### `faqs.ts`

Aquí trobareu les preguntes freqüents (FAQs):

```ts
export const faqs = {
  aboutUabTheHack: [
    { question: m.what_is_uab_the_hack(), answer: m.what_is_uab_the_hack_description() },
    // ...
  ],
  application: [
    { question: m.who_can_attend_the_event(), answer: m.who_can_attend_the_event_description() },
    // ...
  ],
  teams: [
    { question: "Pregunta de l'usuari", answer: "Resposta corresponent" },
    // ...
  ],
}
```

> [!NOTE]
>
> * Cada secció és una llista de diccionaris amb `question` i `answer`.
> * Podeu afegir més preguntes creant nous diccionaris.
> * Per format avançat (links, negreta, CSS) podeu utilitzar HTML i TailwindCSS.

---

## Estructura del Frontend

```python
UAB-THE-HACK/
│
├─ messages/                # Traduccions
│   ├─ ca.json
│   ├─ en.json
│   └─ es.json
│
├─ project.inlang/           # Configuració de Paraglide/Inlang
│   └─ settings.json
│
├─ public/
│   └─ images/               # Imatges públiques
│
├─ src/
│   ├─ assets/
│   │   ├─ images/          # Imatges privades (estàtiques)
│   │   ├─ videos/
│   │   └─ main.css
│   ├─ components/
│   ├─ layouts/
│   ├─ paraglide/            # Fitxers ParaglideJS generats
│   ├─ router/
│   │   └─ index.js
│   ├─ utilities/
│   ├─ views/
│   ├─ App.vue
│   └─ main.js
│
└─ README.md
```

---

## ParaglideJS

[ParaglideJS](https://inlang.com/m/gerre34r/library-inlang-paraglideJs) és una eina per gestionar **contingut multilingüe**:

* Facilita traduccions de textos estàtics i dinàmics.
* Es integra fàcilment amb Vue i altres frameworks.
* Permet centralitzar la configuració dels idiomes a `.project.inlang/settings.json`.

> [!TIP]
> Recomanat: instal·leu l’extensió **Sherlock** per fer traduccions més fàcilment.

---

### Traducció de textos estàtics

* Un text estàtic no canvia mai (p. ex. "Benvinguts a UAB THE HACK").
* Amb Sherlock, seleccioneu el text, premeu `Ctrl + .` (Windows/Linux) o `Cmd + .` (Mac) i trieu **Extract message**.
* Definiu una clau en `snake_case` i utilitzeu `{ m.clau_definida() }` en components Vue.

---

### Traducció de textos dinàmics

* Un text dinàmic té parts variables (p. ex. "Aquest esdeveniment és el dia {dia}").
* Al crear la clau amb Sherlock, passeu un diccionari amb els valors:

```ts
m.clau_definida({ dia: '8 de novembre' })
```

* Podeu afegir tantes claus dinàmiques com calgui.

---

### Traducció a altres idiomes

* Els missatges per defecte estan en català.
* Per afegir traduccions, utilitzeu l’icona de Sherlock a VSCode i escriviu les traduccions a cada idioma (`ca`, `es`, `en`).
* Si no hi ha traducció, es mostrarà el text base (català).
* També podeu editar manualment els fitxers dins `messages/`.
