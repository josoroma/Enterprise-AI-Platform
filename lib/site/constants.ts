import type { Localized } from '@/lib/i18n/types'
import type { SiteNavItem } from '@/lib/site/types'

export const SITE_NAME = 'Enterprise AI Platform'

export const REPOSITORY_URL =
  'https://github.com/josoroma/Enterprise-AI-Platform'

/** Where the site lives when the deploy workflow does not say otherwise. */
export const DEFAULT_ORIGIN = 'https://josoroma.github.io'
export const DEFAULT_BASE_PATH = '/Enterprise-AI-Platform'

/** The skip link and the header point at these elements. */
export const CONTENT_ID = 'content'
export const CATALOG_ID = 'courses'

/** Names that must not appear in a meta description or a shared link's card. */
export const PROVIDER_NAMES =
  /\b(?:AWS|Amazon|Bedrock|SageMaker|Kiro|AIF-C\d+|Anthropic|Claude|CCAR-F)\b/i

/** Open Graph wants a territory too. `es_LA` is its code for Latin America. */
export const OPEN_GRAPH_LOCALES: Localized = { es: 'es_LA', en: 'en_US' }

/** Each edition's name for itself, shown on the link that opens it. */
export const LANGUAGE_NAMES: Localized = { es: 'Español', en: 'English' }

export const SITE_NAV: SiteNavItem[] = [
  {
    id: 'courses',
    label: { es: 'Cursos', en: 'Courses' },
    path: '/',
    hash: `#${CATALOG_ID}`,
  },
  {
    id: 'about',
    label: { es: 'Acerca de', en: 'About' },
    path: '/about/',
  },
]

export const SITE_TEXT = {
  skip: { es: 'Saltar al contenido', en: 'Skip to content' },
  home: { es: 'inicio', en: 'home' },
  mainNav: { es: 'Principal', en: 'Main' },
  menu: { es: 'Menú', en: 'Menu' },
  openMenu: { es: 'Abrir el menú', en: 'Open the menu' },
  closeMenu: { es: 'Cerrar el menú', en: 'Close the menu' },
  appearance: { es: 'Apariencia', en: 'Appearance' },
  system: { es: 'Sistema', en: 'System' },
  light: { es: 'Claro', en: 'Light' },
  dark: { es: 'Oscuro', en: 'Dark' },
  newTab: { es: '(se abre en otra pestaña)', en: '(opens in a new tab)' },
  needsScript: {
    es: 'Esta parte necesita JavaScript. Para usarla, actívelo en su navegador.',
    en: 'This part needs JavaScript. To use it, turn it on in your browser.',
  },
  independence: {
    es: 'Un sitio independiente: ninguna de las empresas o certificaciones que se mencionan lo patrocina ni lo respalda.',
    en: 'An independent site: none of the companies or certifications it mentions sponsor or endorse it.',
  },
  about: { es: 'Acerca de este sitio', en: 'About this site' },
  repository: { es: 'Código en GitHub', en: 'Code on GitHub' },

  homeTitle: {
    es: 'Cursos gratuitos de inteligencia artificial',
    en: 'Free artificial intelligence courses',
  },
  homeDescription: {
    es: 'Cursos gratuitos de inteligencia artificial en español y en inglés, con laboratorios interactivos y preguntas que explican cada respuesta.',
    en: 'Free artificial intelligence courses in Spanish and English, with interactive labs and questions that explain every answer.',
  },
  homeHeading: {
    es: 'Entienda la IA probándola con sus propias manos',
    en: 'Understand AI by trying it yourself',
  },
  homeLead: {
    es: 'Cursos gratuitos en español y en inglés. Cada lección tiene un laboratorio que usted maneja en el navegador y preguntas que explican por qué cada respuesta es correcta o no. No necesita crear una cuenta.',
    en: 'Free courses in Spanish and English. Each lesson has a hands-on lab that runs in your browser, and questions that explain why each answer is right or wrong. You don’t need an account.',
  },
  catalog: { es: 'Cursos', en: 'Courses' },

  aboutTitle: { es: 'Acerca de', en: 'About' },
  aboutDescription: {
    es: 'Quién hace estos cursos, cómo revisamos cada dato, qué fuentes usamos y dónde se guarda su progreso.',
    en: 'Who makes these courses, how we check each fact, which sources we use and where your progress is kept.',
  },
  aboutHeading: {
    es: 'Cursos independientes, con sus fuentes a la vista',
    en: 'Independent courses that show their sources',
  },
  sources: {
    es: 'Las fuentes de cada curso',
    en: 'The sources of each course',
  },
  accessed: { es: 'Leída el {day}.', en: 'Accessed {day}.' },

  missingTitle: { es: 'Esta página no existe', en: 'This page doesn’t exist' },
  missingBody: {
    es: 'La dirección puede tener un error, o la página cambió de lugar. Los cursos están en la página de inicio.',
    en: 'The address may have a typo, or the page has moved. The courses are on the home page.',
  },
  missingLink: { es: 'Ir al inicio', en: 'Go to the home page' },
} satisfies Record<string, Localized>

export const ABOUT_TEXT: { id: string; title: Localized; body: Localized[] }[] =
  [
    {
      id: 'what',
      title: { es: 'Qué encuentra aquí', en: 'What you’ll find here' },
      body: [
        {
          es: 'Este sitio reúne cursos gratuitos de inteligencia artificial para personas que empiezan. Cada lección explica una idea con ejemplos cotidianos, tiene un laboratorio para probarla y termina con preguntas.',
          en: 'This site has free artificial intelligence courses for beginners. Each lesson explains an idea with everyday examples, has a lab to try it in and ends with questions.',
        },
        {
          es: 'Los laboratorios son simulaciones. Funcionan en su navegador, no llaman a ningún modelo real y dicen qué simplifican.',
          en: 'The labs are simulations. They run in your browser, never call a real model and say what they simplify.',
        },
        {
          es: 'Las ediciones en español y en inglés enseñan lo mismo y tienen las mismas respuestas. Puede cambiar de idioma en cualquier página.',
          en: 'The Spanish and English editions teach the same things and have the same answers. You can switch language on any page.',
        },
      ],
    },
    {
      id: 'who',
      title: { es: 'Quién lo hace', en: 'Who makes it' },
      body: [
        {
          es: 'Josoroma hace y mantiene este sitio. El código y los textos de los cursos están en un repositorio público de GitHub.',
          en: 'Josoroma makes and maintains this site. The code and the text of the courses are in a public GitHub repository.',
        },
      ],
    },
    {
      id: 'independence',
      title: {
        es: 'Sin relación con las empresas',
        en: 'Not connected to the companies',
      },
      body: [
        {
          es: 'El sitio no está afiliado a Anthropic, a Amazon Web Services (AWS) ni a ninguna otra empresa que se mencione en los cursos, y ninguna lo patrocina ni lo respalda. Sus nombres les pertenecen y aparecen solo para decir de qué trata cada curso.',
          en: 'The site is not affiliated with Anthropic, Amazon Web Services (AWS) or any other company the courses mention, and none of them sponsor or endorse it. Their names belong to them and appear only to say what each course is about.',
        },
        {
          es: 'Las preguntas son originales y no salen de exámenes reales. Practicar con ellas ayuda a estudiar, pero responderlas bien no garantiza aprobar una certificación.',
          en: 'The questions are original and don’t come from real exams. Practicing with them helps you study, but getting them right doesn’t guarantee that you’ll pass a certification exam.',
        },
      ],
    },
    {
      id: 'progress',
      title: {
        es: 'Su progreso se queda en este dispositivo',
        en: 'Your progress stays on this device',
      },
      body: [
        {
          es: 'Este navegador guarda cuál fue la última lección que abrió en cada curso y sus resultados en la práctica, las tarjetas, los cuestionarios y los exámenes de práctica, también las respuestas de un examen sin terminar. El sitio no envía esos datos a ningún servidor.',
          en: 'This browser remembers the last lesson you opened in each course and your results in practice, flashcards, quizzes and practice exams, including the answers of an exam you haven’t finished. The site doesn’t send that data to any server.',
        },
        {
          es: 'Si borra los datos del navegador o usa otro navegador u otro dispositivo, empieza sin progreso. La página de cada curso tiene un botón para borrar lo guardado.',
          en: 'If you clear your browser’s data or use another browser or device, you start with no progress. Each course page has a button that erases what was saved.',
        },
      ],
    },
    {
      id: 'facts',
      title: { es: 'Cómo revisamos los datos', en: 'How we check the facts' },
      body: [
        {
          es: 'Cada dato lleva un enlace a su fuente. Antes de citar una página la abrimos, encontramos el dato en ella y anotamos la fecha. Preferimos las fuentes primarias: guías de examen, documentación oficial y artículos de investigación originales.',
          en: 'Each fact links to its source. Before citing a page we open it, find the fact there and note the date. We prefer primary sources: exam guides, official documentation and original research papers.',
        },
        {
          es: 'Los precios, los límites y los detalles de un examen cambian. Confírmelos en la fuente antes de tomar una decisión, como pagar una inscripción.',
          en: 'Prices, limits and exam details change. Confirm them at the source before you decide something, such as paying to register.',
        },
      ],
    },
  ]
