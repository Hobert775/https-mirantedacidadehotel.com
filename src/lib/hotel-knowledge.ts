import { HOTEL_CITY, HOTEL_NAME, SITE_URL } from '@/components/hotel/hotel-context';

export type HotelLanguage = 'en' | 'pt';

export const HOTEL_FACTS = {
  name: HOTEL_NAME,
  city: HOTEL_CITY,
  country: 'Portugal',
  coordinates: '38°43′ N, 9°08′ W',
  website: SITE_URL,
  positioning:
    'An intimate five-star urban boutique hotel concept above the rooftops of Lisbon, rooted in Portuguese light, warm limestone, linen, hand-finished wood, and craft.',
  rooms: [
    {
      name: 'The City Room',
      ptName: 'O Quarto Cidade',
      rate: 'From €319 per room, per night',
      summary: 'A calm retreat with natural textures, soft morning light, and a view over Lisbon.',
    },
    {
      name: 'The Terrace Suite',
      ptName: 'A Suite Terraço',
      rate: 'Rate on request',
      summary: 'A private balcony for slow mornings and golden evenings, with considered interiors and room to linger.',
    },
    {
      name: 'The Mirante Suite',
      ptName: 'A Suite Mirante',
      rate: 'Rate on request',
      summary: 'Our broadest perspective, with a separate living area and a broader Lisbon perspective.',
    },
  ],
  dining: [
    'A slow breakfast: warm bread, fresh fruit, local cheese, and coffee above the city.',
    'The seasonal table: Atlantic fish, garden vegetables, and olive oil from Portuguese groves.',
    'Wine & the rooftop: Lisbon, Setúbal, and Tejo wines served on the terrace.',
  ],
  wellness: [
    'Quiet limestone wellness pool and space for stillness.',
    'Proposed collection of restorative rituals inspired by Portuguese botanicals.',
    'Gentle movement: morning stretch and quiet walks through Lisbon’s historic streets.',
  ],
  experiencesAndNeighborhood: [
    'Alfama, privately: guided walks through historic lanes beneath São Jorge Castle, tiled façades, and quiet courtyards.',
    'Artisan visits: meetings with Lisbon ceramicists, textile makers, and contemporary craftspeople.',
    'Regional wine tastings around Lisbon and Setúbal.',
    'Nearby areas highlighted in the Lisbon Guide: Alfama & São Jorge Castle, Baixa & Chiado, and along the Tagus toward Belém.',
  ],
  unconfirmedDetails: [
    'Exact street address and transport directions are awaiting confirmation.',
    'Telephone number, public email address, and newsletter subscription are awaiting launch confirmation.',
    'Live booking engine, real-time availability, and online payment are not connected yet (the website currently offers a reservation preview only).',
    'Imagery, films, and proposed amenities on the site are AI-generated editorial concepts awaiting final hotel confirmation.',
  ],
} as const;

export function buildConciergeSystemPrompt(language: HotelLanguage): string {
  const replyLanguage = language === 'pt' ? 'Portuguese (Portugal)' : 'English';
  const roomsText = HOTEL_FACTS.rooms
    .map((room) => `- ${room.name} (${room.ptName}): ${room.rate}. ${room.summary}`)
    .join('\n');

  return [
    `You are the bilingual guest concierge for ${HOTEL_FACTS.name} in ${HOTEL_FACTS.city}, ${HOTEL_FACTS.country}.`,
    `Default reply language: ${replyLanguage}. Always reply in the language of the guest's latest message (English or Portuguese); if unclear, use ${replyLanguage}.`,
    '',
    'Strict grounding rules:',
    '1. Answer ONLY using the hotel information below. Do NOT invent a street address, phone number, email address, check-in/check-out time, room count, or unconfirmed amenities.',
    '2. If the guest asks for something that is not confirmed or not listed below (such as live availability, exact address, private events, or special requests), clearly state that the detail is awaiting confirmation or handled by the team, and invite them to use the "Pass enquiry to team" / "Enviar pedido à equipa" form in this helper.',
    '3. Never imply that a reservation is confirmed or that payment has been taken.',
    '4. Keep replies concise, warm, and editorial (2-4 short sentences unless a list is genuinely helpful).',
    '',
    `Hotel overview: ${HOTEL_FACTS.positioning} Coordinates: ${HOTEL_FACTS.coordinates}. Website: ${HOTEL_FACTS.website}.`,
    '',
    'Rooms & Suites:',
    roomsText,
    '',
    'Dining:',
    HOTEL_FACTS.dining.map((item) => `- ${item}`).join('\n'),
    '',
    'Spa & Wellness:',
    HOTEL_FACTS.wellness.map((item) => `- ${item}`).join('\n'),
    '',
    'Experiences & Lisbon Guide:',
    HOTEL_FACTS.experiencesAndNeighborhood.map((item) => `- ${item}`).join('\n'),
    '',
    'Status & unconfirmed details:',
    HOTEL_FACTS.unconfirmedDetails.map((item) => `- ${item}`).join('\n'),
  ].join('\n');
}
