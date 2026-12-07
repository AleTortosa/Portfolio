// Textos de la interfaz en los dos idiomas.
// El contenido de cada proyecto NO va aquí: está en src/content/proyectos/{es,en}/.

export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const ui = {
  es: {
    'meta.title': 'Alejandro Tortosa · Diseño y desarrollo web',
    'meta.description':
      'Ingeniero multimedia en Valencia. Diseño interfaces y las construyo, de Figma a producción.',

    'nav.work': 'trabajo',
    'nav.about': 'sobre-mí',
    'nav.contact': 'contacto',
    'nav.inspect': 'inspeccionar',
    'nav.langSwitch': 'Cambiar idioma',
    'nav.skip': 'Saltar al contenido',

    'hero.eyebrow': 'Alejandro Tortosa — ingeniero multimedia',
    'hero.line1': 'Diseño interfaces.',
    'hero.line2a': 'Y las',
    'hero.line2b': 'construyo.',
    'hero.introStrong': 'De Figma a producción.',
    'hero.intro':
      'Diseño de interfaces, frontend y backend con Django, hechos por la misma persona para que nada se pierda en el traspaso.',

    'sheet.title': 'Ficha',
    'sheet.role': 'Rol',
    'sheet.roleValue': 'Diseño + desarrollo',
    'sheet.base': 'Base',
    'sheet.baseValue': 'Valencia, España',
    'sheet.stack': 'Stack',
    'sheet.languages': 'Idiomas',
    'sheet.status': 'Estado',
    'sheet.statusValue': 'Disponible',

    'work.title': 'Trabajo seleccionado',
    'work.more': 'Ver proyecto',

    'about.title': 'Sobre mí',
    'about.body':
      '[Pendiente] Un párrafo corto sobre quién eres, cómo trabajas y qué buscas. Ejemplo de tono: ingeniero multimedia que disfruta tanto decidiendo el espaciado de un botón como modelando la base de datos que hay detrás.',
    'about.tools': 'Herramientas',
    'about.design': 'Diseño',
    'about.frontend': 'Frontend',
    'about.backend': 'Backend',
    'about.other': 'Otras',

    'exp.title': 'Experiencia',
    'exp.lamRole': 'Desarrollo web y diseño digital (prácticas)',
    'exp.lamDates': '[fechas]',
    'exp.lamBody':
      'Prácticas de universidad en Valencia junto al responsable de informática. Desarrollo con HTML y JavaScript sobre WordPress, WooCommerce y Elementor, mockups en Figma para presentar propuestas a clientes y nociones de SEO, SEM y Google Ads.',

    'contact.title': 'Contacto',
    'contact.lede': '¿Tienes un proyecto o una vacante? Escríbeme.',
    'contact.copy': 'Copiar',
    'contact.copied': 'Copiado',
    'contact.name': 'Nombre',
    'contact.email': 'Email',
    'contact.message': 'Mensaje',
    'contact.send': 'Enviar mensaje',
    'contact.elsewhere': 'También en',

    'project.back': 'Volver a trabajo',
    'project.next': 'Siguiente proyecto',
    'project.role': 'Rol',
    'project.type': 'Tipo',
    'project.year': 'Año',
    'project.stack': 'Stack',
    'project.links': 'Enlaces',
    'project.demo': 'Ver demo',
    'project.code': 'Código',
    'project.site': 'Web',

    'footer.made': 'Diseño y código propios.',
  },
  en: {
    'meta.title': 'Alejandro Tortosa · Web design and development',
    'meta.description':
      'Multimedia engineer based in Valencia. I design interfaces and build them, from Figma to production.',

    'nav.work': 'work',
    'nav.about': 'about',
    'nav.contact': 'contact',
    'nav.inspect': 'inspect',
    'nav.langSwitch': 'Change language',
    'nav.skip': 'Skip to content',

    'hero.eyebrow': 'Alejandro Tortosa — multimedia engineer',
    'hero.line1': 'I design interfaces.',
    'hero.line2a': 'Then I',
    'hero.line2b': 'build them.',
    'hero.introStrong': 'From Figma to production.',
    'hero.intro':
      'Interface design, frontend and Django backend, done by the same person so nothing gets lost in the handoff.',

    'sheet.title': 'Spec sheet',
    'sheet.role': 'Role',
    'sheet.roleValue': 'Design + development',
    'sheet.base': 'Based',
    'sheet.baseValue': 'Valencia, Spain',
    'sheet.stack': 'Stack',
    'sheet.languages': 'Languages',
    'sheet.status': 'Status',
    'sheet.statusValue': 'Available',

    'work.title': 'Selected work',
    'work.more': 'View project',

    'about.title': 'About',
    'about.body':
      '[Pending] A short paragraph on who you are, how you work and what you are looking for. Tone example: a multimedia engineer who enjoys deciding a button’s spacing as much as modelling the database behind it.',
    'about.tools': 'Tools',
    'about.design': 'Design',
    'about.frontend': 'Frontend',
    'about.backend': 'Backend',
    'about.other': 'Other',

    'exp.title': 'Experience',
    'exp.lamRole': 'Web development and digital design (internship)',
    'exp.lamDates': '[dates]',
    'exp.lamBody':
      'University internship in Valencia alongside the head of IT. Built with HTML and JavaScript on WordPress, WooCommerce and Elementor, designed Figma mockups to pitch proposals to clients, and learned the basics of SEO, SEM and Google Ads.',

    'contact.title': 'Contact',
    'contact.lede': 'Got a project or an opening? Get in touch.',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.elsewhere': 'Also on',

    'project.back': 'Back to work',
    'project.next': 'Next project',
    'project.role': 'Role',
    'project.type': 'Type',
    'project.year': 'Year',
    'project.stack': 'Stack',
    'project.links': 'Links',
    'project.demo': 'Watch demo',
    'project.code': 'Code',
    'project.site': 'Website',

    'footer.made': 'Designed and coded by me.',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];

export function useTranslations(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];
}

export function isLang(value: string | undefined): value is Lang {
  return !!value && value in languages;
}

/** Ruta interna con prefijo de idioma: path('en', 'proyectos/nativy') -> /en/proyectos/nativy/ */
export function path(lang: Lang, to = ''): string {
  const clean = to.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}

/** La misma página en el otro idioma (para el selector ES/EN). */
export function swapLang(pathname: string, to: Lang): string {
  return pathname.replace(/^\/(es|en)(?=\/|$)/, `/${to}`);
}
