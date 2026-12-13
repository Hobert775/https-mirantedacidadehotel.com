import { z } from 'zod';
import { HOTEL_CITY, HOTEL_NAME } from '@/components/hotel/hotel-context';
import type { HotelImageKey } from '@/components/hotel/hotel-media';

export const accentPresetSchema = z.enum(['terracotta', 'brass', 'forest', 'slate']);
export type AccentPreset = z.infer<typeof accentPresetSchema>;

export const roomConfigSchema = z.object({
  id: z.string(),
  nameEn: z.string(),
  namePt: z.string(),
  rateEn: z.string(),
  ratePt: z.string(),
  descriptionEn: z.string(),
  descriptionPt: z.string(),
  imageKey: z.enum([
    'terrace',
    'suite',
    'wellness',
    'neighborhood',
    'room',
    'dining',
    'exteriorHero',
    'teamArrival',
  ]),
});

export type RoomConfig = z.infer<typeof roomConfigSchema>;

export const siteConfigSchema = z.object({
  brand: z.object({
    hotelName: z.string().min(1),
    hotelCity: z.string().min(1),
    taglineEn: z.string(),
    taglinePt: z.string(),
    coordinates: z.string(),
    showConceptNotice: z.boolean(),
  }),
  hero: z.object({
    mediaMode: z.enum(['image', 'video']),
    imageKey: z.enum([
      'terrace',
      'suite',
      'wellness',
      'neighborhood',
      'room',
      'dining',
      'exteriorHero',
      'teamArrival',
    ]),
    titleEn: z.string(),
    titlePt: z.string(),
    italicEn: z.string(),
    italicPt: z.string(),
    subtitleEn: z.string(),
    subtitlePt: z.string(),
    ctaEn: z.string(),
    ctaPt: z.string(),
  }),
  team: z.object({
    enabled: z.boolean(),
    imageKey: z.enum([
      'terrace',
      'suite',
      'wellness',
      'neighborhood',
      'room',
      'dining',
      'exteriorHero',
      'teamArrival',
    ]),
    eyebrowEn: z.string(),
    eyebrowPt: z.string(),
    titleEn: z.string(),
    titlePt: z.string(),
    bodyEn: z.string(),
    bodyPt: z.string(),
  }),
  rooms: z.array(roomConfigSchema).min(1),
  theme: z.object({
    accentPreset: accentPresetSchema,
  }),
  operations: z.object({
    bookingMode: z.enum(['preview', 'external']),
    bookingExternalUrl: z.string(),
    contactEmail: z.string(),
    contactPhone: z.string(),
    contactAddress: z.string(),
    conciergeEnabled: z.boolean(),
  }),
  sections: z.object({
    bookingBar: z.boolean(),
    editorialCards: z.boolean(),
    diningPreview: z.boolean(),
    wellnessFeature: z.boolean(),
    destinationFeature: z.boolean(),
    quoteSection: z.boolean(),
    galleryPreview: z.boolean(),
  }),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brand: {
    hotelName: HOTEL_NAME,
    hotelCity: HOTEL_CITY,
    taglineEn: 'A QUIETER WAY TO SEE THE CITY',
    taglinePt: 'UMA FORMA MAIS TRANQUILA DE VER A CIDADE',
    coordinates: '38°43′ N   9°08′ W',
    showConceptNotice: true,
  },
  hero: {
    mediaMode: 'image',
    imageKey: 'exteriorHero',
    titleEn: 'Lisbon, from a',
    titlePt: 'Lisboa, de uma',
    italicEn: 'higher perspective.',
    italicPt: 'perspetiva mais alta.',
    subtitleEn:
      'A quieter way to see the city. An intimate five-star retreat above the rooftops, shaped by Portuguese light, craft, and hospitality.',
    subtitlePt:
      'Uma forma mais tranquila de ver a cidade. Um refúgio íntimo de cinco estrelas acima dos telhados, inspirado pela luz, pelos ofícios e pela hospitalidade portuguesa.',
    ctaEn: 'Discover the hotel',
    ctaPt: 'Descubra o hotel',
  },
  team: {
    enabled: true,
    imageKey: 'teamArrival',
    eyebrowEn: 'AT YOUR ARRIVAL',
    eyebrowPt: 'À SUA CHEGADA',
    titleEn: 'Welcomed by name, never rushed.',
    titlePt: 'Recebido pelo nome, sem pressas.',
    bodyEn:
      'From our head concierge to our front-desk hosts waiting at the limestone entrance, every stay begins with quiet Portuguese warmth and local insight.',
    bodyPt:
      'Do nosso concierge principal aos anfitriões à entrada em pedra calcária, cada estadia começa com hospitalidade portuguesa tranquila e conhecimento local.',
  },
  rooms: [
    {
      id: 'city-room',
      nameEn: 'The City Room',
      namePt: 'O Quarto Cidade',
      rateEn: 'From €319 / night',
      ratePt: 'Desde 319 € / noite',
      descriptionEn: 'Natural textures, soft morning light, and a calm view over Lisbon.',
      descriptionPt: 'Texturas naturais, luz suave e uma vista tranquila sobre Lisboa.',
      imageKey: 'room',
    },
    {
      id: 'terrace-suite',
      nameEn: 'The Terrace Suite',
      namePt: 'A Suite Terraço',
      rateEn: 'Rate on request',
      ratePt: 'Tarifa sob consulta',
      descriptionEn: 'A private balcony, considered interiors, and room to linger.',
      descriptionPt: 'Varanda privada, interiores cuidados e espaço para ficar.',
      imageKey: 'suite',
    },
    {
      id: 'mirante-suite',
      nameEn: 'The Mirante Suite',
      namePt: 'A Suite Mirante',
      rateEn: 'Rate on request',
      ratePt: 'Tarifa sob consulta',
      descriptionEn: 'Our broadest perspective, with an elegant separate living space.',
      descriptionPt: 'A nossa perspetiva mais ampla, com uma sala de estar separada.',
      imageKey: 'terrace',
    },
  ],
  theme: {
    accentPreset: 'terracotta',
  },
  operations: {
    bookingMode: 'preview',
    bookingExternalUrl: '',
    contactEmail: '',
    contactPhone: '',
    contactAddress: '',
    conciergeEnabled: true,
  },
  sections: {
    bookingBar: true,
    editorialCards: true,
    diningPreview: true,
    wellnessFeature: true,
    destinationFeature: true,
    quoteSection: true,
    galleryPreview: true,
  },
};

export const ACCENT_PRESETS: Record<
  AccentPreset,
  { label: string; accent: string; primary: string; brass: string }
> = {
  terracotta: {
    label: 'Lisbon Terracotta (Default)',
    accent: 'oklch(0.57 0.095 47)',
    primary: 'oklch(0.285 0.038 154)',
    brass: 'oklch(0.72 0.075 82)',
  },
  brass: {
    label: 'Aged Brass & Olive',
    accent: 'oklch(0.62 0.09 82)',
    primary: 'oklch(0.27 0.035 140)',
    brass: 'oklch(0.76 0.08 85)',
  },
  forest: {
    label: 'Deep Forest & Stone',
    accent: 'oklch(0.36 0.05 154)',
    primary: 'oklch(0.23 0.032 154)',
    brass: 'oklch(0.72 0.075 82)',
  },
  slate: {
    label: 'Tagus Slate & Sand',
    accent: 'oklch(0.45 0.04 220)',
    primary: 'oklch(0.26 0.03 220)',
    brass: 'oklch(0.74 0.06 80)',
  },
};

export const SITE_CONFIG_STORAGE_KEY = 'mirante_site_config_v1';
export const SITE_CONFIG_CHANNEL = 'mirante_site_config_sync';

function getObjectProp(source: object, key: string): Record<string, unknown> {
  if (!(key in source)) return {};
  const value = Reflect.get(source, key);
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const record: Record<string, unknown> = {};
  for (const [entryKey, entryVal] of Object.entries(value)) {
    record[entryKey] = entryVal;
  }
  return record;
}

export function mergeSiteConfig(partial: unknown): SiteConfig {
  if (!partial || typeof partial !== 'object' || Array.isArray(partial)) return DEFAULT_SITE_CONFIG;
  const roomsProp = Reflect.get(partial, 'rooms');
  const merged = {
    brand: { ...DEFAULT_SITE_CONFIG.brand, ...getObjectProp(partial, 'brand') },
    hero: { ...DEFAULT_SITE_CONFIG.hero, ...getObjectProp(partial, 'hero') },
    team: { ...DEFAULT_SITE_CONFIG.team, ...getObjectProp(partial, 'team') },
    rooms: Array.isArray(roomsProp) ? roomsProp : DEFAULT_SITE_CONFIG.rooms,
    theme: { ...DEFAULT_SITE_CONFIG.theme, ...getObjectProp(partial, 'theme') },
    operations: { ...DEFAULT_SITE_CONFIG.operations, ...getObjectProp(partial, 'operations') },
    sections: { ...DEFAULT_SITE_CONFIG.sections, ...getObjectProp(partial, 'sections') },
  };
  const parsed = siteConfigSchema.safeParse(merged);
  return parsed.success ? parsed.data : DEFAULT_SITE_CONFIG;
}

export const IMAGE_OPTIONS: { key: HotelImageKey; label: string }[] = [
  { key: 'exteriorHero', label: 'Hotel Exterior Hero (Generated)' },
  { key: 'teamArrival', label: 'Hotel Team at Entrance (Generated)' },
  { key: 'terrace', label: 'Rooftop Terrace' },
  { key: 'suite', label: 'Terrace Suite' },
  { key: 'room', label: 'City Room' },
  { key: 'dining', label: 'Dining Table' },
  { key: 'wellness', label: 'Limestone Pool' },
  { key: 'neighborhood', label: 'Lisbon Lane' },
];
