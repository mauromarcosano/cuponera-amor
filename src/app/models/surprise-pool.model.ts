export interface SurpriseOption {
  text: string;
  emoji: string;
  place: 'pipa' | 'rosario' | 'ambos';
  category: 'pipa' | 'cita' | 'tranqui' | 'picante';
  query: string;
}

export const SURPRISE_POOL: SurpriseOption[] = [
  // --- PIPA (BRASIL) ---
  {
    emoji: '🐬',
    text: 'Ir con marea baja a Baía dos Golfinhos a ver delfines de cerca.',
    place: 'pipa',
    category: 'pipa',
    query: 'dolphins ocean beach'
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
    text: 'Tarde en Praia do Amor en las piletas naturales entre las rocas.',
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
    emoji: '🌴',
    text: 'Paseo nocturno por la Av. Baía dos Golfinhos a cenar y comer helado.',
    place: 'pipa',
    category: 'pipa',
    query: 'ice cream night walk'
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
    text: 'Coquita helada, açaí y pipas en Pipa (chiste obligado).',
    place: 'pipa',
    category: 'pipa',
    query: 'cold soda beach'
  },
  {
    emoji: '📸',
    text: 'Fotos en el Chapadão o en la playa hasta que salga la foto.',
    place: 'pipa',
    category: 'pipa',
    query: 'taking photos beach'
  },

  // --- ROSARIO ---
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
    emoji: '🍔',
    text: 'Hamburguesa bajonera con coquita bien fría.',
    place: 'rosario',
    category: 'cita',
    query: 'burger eating'
  },
  {
    emoji: '🌭',
    text: 'Pancho en un carrito (Jorgito Jr o el que pinte) con lluvia de papas.',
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
  {
    emoji: '🎬',
    text: 'Noche de pelis en casa (elegís vos: romántica, comedia o la que pinte).',
    place: 'rosario',
    category: 'tranqui',
    query: 'watching movie couple popcorn'
  },

  // --- AMBOS ---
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
    text: 'Pintar o plastimasa + vinito (revancha).',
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
