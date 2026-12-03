export type Lang = 'es' | 'en';

export const routes = {
  home: { es: '/', en: '/en/' },
  works: { es: '/obras/', en: '/en/works/' },
  spaces: { es: '/espacios/', en: '/en/spaces/' },
  about: { es: '/sobre-mi/', en: '/en/about/' },
} as const;

export const workPath = (lang: Lang, id: string) => `${routes.works[lang]}${id}/`;

export const categories = {
  flores: { es: 'Flores', en: 'Flowers' },
  paisajes: { es: 'Paisajes', en: 'Landscapes' },
  cactus: { es: 'Cactus y desierto', en: 'Cacti & desert' },
  fauna: { es: 'Fauna y trópico', en: 'Wildlife & tropics' },
  frutos: { es: 'Frutos', en: 'Fruit' },
} as const;
export type Category = keyof typeof categories;

export const tags: Record<string, { es: string; en: string }> = Object.fromEntries(
  `abstracto:abstracto:abstract|agua:agua:water|amapolas:amapolas:poppies|amarillo:amarillo:yellow|anemonas:anémonas:anemones|atardecer:atardecer:sunset|aves:aves:birds|azul:azul:blue|botanica:botánica:botanical|bosque:bosque:forest|casa:arquitectura:architecture|cielo:cielo:sky|desierto:desierto:desert|felinos:felinos:big cats|flores-silvestres:flores silvestres:wildflowers|lila:lila:lilac|luz:luz:light|minimal:minimalista:minimal|montanas:montañas:mountains|naranja:naranja:orange|nenufares:nenúfares:water lilies|nopal:nopal:prickly pear|orquideas:orquídeas:orchids|paisaje:paisaje:landscape|patagonia:Patagonia:Patagonia|ramo:ramo:bouquet|retrato:retrato:portrait|rojo:rojo:red|rosa:rosa:pink|selva:selva:jungle|tropical:tropical:tropical|turquesa:turquesa:turquoise|verde:verde:green`
    .split('|')
    .map((r) => { const [k, es, en] = r.split(':'); return [k, { es, en }]; }),
);

export const ui = {
  es: {
    nav: { works: 'Obras', spaces: 'En espacios', about: 'Sobre mí' },
    role: 'Acuarelas',
    heroTitle: 'Naturaleza salvaje, en acuarela',
    heroText: 'Flores silvestres, montañas, nieblas y el color del trópico sudamericano.',
    seeAll: 'Ver todas las obras', selected: 'Obras seleccionadas', all: 'Todas',
    spacesTitle: 'En espacios', spacesText: 'Visualizaciones de las obras en interiores.',
    aboutTitle: 'Sobre mí', readMore: 'Conocer a Elena',
    about: [
      'Elena empezó a pintar inspirada por su vida en la Patagonia. Una naturaleza salvaje e indómita, con todos los colores y matices posibles: flores silvestres, montañas y nieblas que creaban cada día escenas que pedían ser pintadas.',
      'A esa mirada se sumó el color tropical de Sudamérica. Así comenzó su viaje por el mundo de la acuarela.',
    ],
    technique: 'Técnica', watercolor: 'Acuarela', category: 'Categoría', year: 'Año', size: 'Medidas',
    tags: 'Etiquetas', zoom: 'Ampliar', details: 'Ver ficha', back: 'Todas las obras',
    prev: 'Anterior', next: 'Siguiente', close: 'Cerrar', inSpace: 'En un espacio', related: 'También te puede gustar',
    contact: 'Contacto', ask: 'Consultar sobre esta obra', menu: 'Menú', works: 'obras', rights: 'Todos los derechos reservados',
    notFound: 'Página no encontrada',
  },
  en: {
    nav: { works: 'Works', spaces: 'In spaces', about: 'About' },
    role: 'Watercolours',
    heroTitle: 'Untamed nature, in watercolour',
    heroText: 'Wildflowers, mountains, mist and the colour of the South American tropics.',
    seeAll: 'View all works', selected: 'Selected works', all: 'All',
    spacesTitle: 'In spaces', spacesText: 'Visualisations of the works in interiors.',
    aboutTitle: 'About', readMore: 'Meet Elena',
    about: [
      'Elena began to paint inspired by her life in Patagonia. A wild, untamed nature in every possible colour and shade: wildflowers, mountains and mist that composed scenes every day, asking to be painted.',
      'To that way of seeing came the tropical colour of South America. That is how her journey into watercolour began.',
    ],
    technique: 'Medium', watercolor: 'Watercolour', category: 'Category', year: 'Year', size: 'Size',
    tags: 'Tags', zoom: 'Enlarge', details: 'View details', back: 'All works',
    prev: 'Previous', next: 'Next', close: 'Close', inSpace: 'In a space', related: 'You may also like',
    contact: 'Contact', ask: 'Enquire about this work', menu: 'Menu', works: 'works', rights: 'All rights reserved',
    notFound: 'Page not found',
  },
} as const;
