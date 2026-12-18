import { Cupon } from '../cupon.model';
import { SurpriseOption } from '../models/surprise-pool.model';

// =========================================================================
// ARCHIVO EDITABLE: acá podés cambiar cualquier texto, cupón o plan.
// Al guardar este archivo, la página se actualiza sola en localhost:4200.
// =========================================================================

export const FECHAS_PIPA = {
  inicio: '2026-12-27', // YYYY-MM-DD (inclusive)
  fin: '2027-03-24'     // YYYY-MM-DD (inclusive)
};

export const TEXTOS = {
  tituloTachado: '1er Mes',
  tituloNuevo: '1er Año',
  tituloLinea2: 'Mi Amor ❤️',
  subtitulo: 'Un año muy hermoso a tu lado mi pecosa. Te amo mucho y por eso volvi a arreglar esta pagina para que elijas lo que quieras hacer juntos. Ojalá lo disfrutes mucho. Feliz 1er año! ❤️',
  contadorTexto: 'juntos desde el 22/12 ❤️',
  sorpresaTitulo: '🎁 Plan del día',
  sorpresaDisclaimer: '* Si no te gusta, convenceme y tirás de vuelta 😉',
  cuponesTitulo: '🎟️ Cupones',
  piePagina: 'Hecha con amor para mi pecosa❤️'
};

// Cupones fijos que aparecen en las tarjetas de abajo
export const CUPONES: Cupon[] = [
  {
    id: 1,
    title: 'Recorrer los becos de Pipa',
    emoji: '✨',
    category: 'pipa',
    badge: '🇧🇷 Pipa',
    description: 'Salimos sin rumbo por los becos y callejones a descubrir bares, arte y comer algo rico.',
    isRedeemed: false
  },
  {
    id: 2,
    title: 'Día de playa',
    emoji: '🏖️',
    category: 'pipa',
    badge: '🇧🇷 Pipa',
    description: 'Madeiro, Praia do Amor, Santuário Ecológico. Yo preparo todo y vos elegís.',
    isRedeemed: false,
    terms: 'Vos no llevás nada.'
  },
  {
    id: 3,
    title: 'Atardecer en Chapadão o Laguna',
    emoji: '🌅',
    category: 'pipa',
    badge: '🇧🇷 Pipa',
    description: 'Vamos a ver caer el sol con una caipi, coquita o lo que quieras.',
    isRedeemed: false
  },
  {
    id: 4,
    title: 'Fotógrafo oficial en Pipa',
    emoji: '📸',
    category: 'pipa',
    badge: '🇧🇷 Pipa',
    description: 'Te saco todas las fotos que quieras en los acantilados y playas.',
    isRedeemed: false
  },
  {
    id: 5,
    title: 'Coquita + Pipas ya',
    emoji: '🥤',
    category: 'rosario',
    badge: '⚡ Cada 12hs',
    description: 'Coquita bien fría y pipas. Voy ya.',
    isRedeemed: false,
    cooldownHours: 12,
    lastRedeemed: 0,
    terms: 'Vale también por helado o açaí.'
  },
  {
    id: 6,
    title: 'Noche de peli o serie',
    emoji: '🎬',
    category: 'rosario',
    badge: 'donde sea',
    description: 'Elegís vos la peli o serie que quieras y yo pongo algo rico para verla juntitos.',
    isRedeemed: false,
    options: ['💘 Romántica', '👠 Sex and the City', "🩺 Grey's Anatomy", '😂 Comedia', '👻 Terror', '🎲 Sorpresa'],
    userNote: ''
  },
  {
    id: 7,
    title: 'Chef en casa',
    emoji: '🥩',
    category: 'rosario',
    badge: '🇦🇷 Rosario',
    description: 'Yo cocino, sirvo y lavo todo. Vos solo comés(no vale criticar)',
    isRedeemed: false,
    terms: 'Excepto si juega centralito.'
  },
  {
    id: 8,
    title: 'Masajes',
    emoji: '💆‍♀️',
    category: 'rosario',
    badge: '❤️ Capricho',
    description: '20 min de masajes (5 extra por el año) + besos.',
    isRedeemed: false,
    terms: 'Sin besos con los ojos abiertos como los tuyos.'
  },
  {
    id: 9,
    title: 'Vale Comodín',
    emoji: '🃏',
    category: 'rosario',
    badge: '🃏 Comodín',
    description: 'Escribí el capricho que quieras y te lo cumplo.',
    isRedeemed: false,
    requiresInput: true,
    userNote: ''
  }
];

// Planes que salen en el sorteo del día ("🎁 Plan del día")
export const PLANES_SORPRESA: SurpriseOption[] = [
  // --- PIPA (BRASIL) ---
  {
    emoji: '✨',
    text: 'Perdernos de noche recorriendo los becos de Pipa y entrar al lugarcito que más nos llame.',
    place: 'pipa',
    category: 'pipa',
    query: 'night street lights couple'
  },
  {
    emoji: '🌿',
    text: 'Hacer las trilhas del Santuário Ecológico buscando miradores de delfines y tortugas.',
    place: 'pipa',
    category: 'pipa',
    query: 'jungle trail ocean view'
  },
  {
    emoji: '🐬',
    text: 'Ir con marea baja a Baía dos Golfinhos a ver delfines de cerca.',
    place: 'pipa',
    category: 'pipa',
    query: 'dolphins ocean beach'
  },
  {
    emoji: '🥾',
    text: 'Travesía por la arena con marea baja de Madeiro a Cacimbinhas.',
    place: 'pipa',
    category: 'pipa',
    query: 'walking beach cliffs'
  },
  {
    emoji: '🐢',
    text: 'Aventura a Praia das Minas (la playa virgen después del Chapadão).',
    place: 'pipa',
    category: 'pipa',
    query: 'wild beach ocean'
  },
  {
    emoji: '🌅',
    text: 'Atardecer en el Chapadão mirando la Praia do Amor desde arriba.',
    place: 'pipa',
    category: 'pipa',
    query: 'cliff ocean sunset'
  },
  {
    emoji: '🏖️',
    text: 'Día entero en Praia do Madeiro (mar, parador y caipi).',
    place: 'pipa',
    category: 'pipa',
    query: 'tropical beach relax'
  },
  {
    emoji: '❤️',
    text: 'Meternos en las piletas naturales entre las rocas en Praia do Amor.',
    place: 'pipa',
    category: 'pipa',
    query: 'ocean waves beach'
  },
  {
    emoji: '🚤',
    text: 'Atardecer en la Lagoa de Guaraíras (Tibau do Sul) con tragos.',
    place: 'pipa',
    category: 'pipa',
    query: 'lagoon sunset drinks'
  },
  {
    emoji: '🛶',
    text: 'Alquilar kayak o paddle en Madeiro a buscar tortugas.',
    place: 'pipa',
    category: 'pipa',
    query: 'kayak sea turtle'
  },
  {
    emoji: '🚙',
    text: 'Paseo en buggy o cuatri hasta Sibaúma / Barra do Cunhaú.',
    place: 'pipa',
    category: 'pipa',
    query: 'beach buggy adventure'
  },
  {
    emoji: '🥤',
    text: 'Coquita helada, açaí y pipas en Pipa.',
    place: 'pipa',
    category: 'pipa',
    query: 'cold soda beach'
  },

  // --- ROSARIO ---
  {
    emoji: '🍔',
    text: 'Hamburguesita con coquita bien fría.',
    place: 'rosario',
    category: 'cita',
    query: 'burger eating'
  },
  {
    emoji: '🍻',
    text: 'Tomar unas birras por Pichincha.',
    place: 'rosario',
    category: 'cita',
    query: 'beer cheers'
  },
  {
    emoji: '🥪',
    text: 'Noche de Carlitos con papas en Pellegrini.',
    place: 'rosario',
    category: 'cita',
    query: 'grilled cheese sandwich'
  },
  {
    emoji: '🍷',
    text: 'Volver al primer beso: Sangría de la Tía y pipas.',
    place: 'rosario',
    category: 'cita',
    query: 'red wine cheers love'
  },
  {
    emoji: '🧉',
    text: 'Mates con chipá y pipas en el Parque España.',
    place: 'rosario',
    category: 'tranqui',
    query: 'drinking mate argentina'
  },
  {
    emoji: '🌭',
    text: 'Unos panchos en Jorgito Jr (o algún carrito) con lluvia de papas.',
    place: 'rosario',
    category: 'cita',
    query: 'hot dog eating funny'
  },
  {
    emoji: '🍕',
    text: 'Noche de pizzas en Lo de Pedro o un bar nuevo.',
    place: 'rosario',
    category: 'cita',
    query: 'pizza eating'
  },
  {
    emoji: '🏖️',
    text: 'Planear día de isla con mate y picada.',
    place: 'rosario',
    category: 'tranqui',
    query: 'river beach picnic'
  },
  {
    emoji: '🚲',
    text: 'Domingo de Calle Recreativa por Oroño + merienda.',
    place: 'rosario',
    category: 'tranqui',
    query: 'bicycle couple'
  },
  // --- AMBOS ---
  {
    emoji: '👠',
    text: 'Ver una peli de Sex and the City con algo rico para tomar.',
    place: 'ambos',
    category: 'tranqui',
    query: 'cocktails movie night'
  },
  {
    emoji: '🩺',
    text: "Maratón de Grey's Anatomy abrazados con helado o pipas.",
    place: 'ambos',
    category: 'tranqui',
    query: 'watching tv popcorn couple'
  },
  {
    emoji: '🎬',
    text: 'Noche de pelis en casa (romántica, comedia o la que quieras).',
    place: 'ambos',
    category: 'tranqui',
    query: 'watching movie couple popcorn'
  },
  {
    emoji: '🚿',
    text: 'Ducha larga juntos después de la playa (para ahorrar agua).',
    place: 'ambos',
    category: 'picante',
    query: 'shower relax'
  },
  {
    emoji: '🧴',
    text: 'Masajes con crema o aceite por todo el cuerpo.',
    place: 'ambos',
    category: 'picante',
    query: 'sensual massage'
  },
  {
    emoji: '🔥',
    text: 'Vale por un rapidito.',
    place: 'ambos',
    category: 'picante',
    query: 'sexy couple kissing'
  },
  {
    emoji: '👑',
    text: 'Hoy vos mandás: yo hago lo que pidas.',
    place: 'ambos',
    category: 'picante',
    query: 'queen crown'
  },
  {
    emoji: '🃏',
    text: 'Cartas apostando prendas.',
    place: 'ambos',
    category: 'picante',
    query: 'playing cards fun'
  },
  {
    emoji: '🎨',
    text: 'Pintar o plastimasa + vinito.',
    place: 'ambos',
    category: 'tranqui',
    query: 'painting art funny'
  },
  {
    emoji: '🎟️',
    text: 'COMODÍN: Elegí vos el plan que quieras de la lista.',
    place: 'ambos',
    category: 'tranqui',
    query: 'golden ticket'
  }
];
