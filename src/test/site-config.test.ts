import { describe, expect, it } from 'vitest';
import { hotelImages } from '@/components/hotel/hotel-media';
import { ACCENT_PRESETS, DEFAULT_SITE_CONFIG, mergeSiteConfig } from '@/lib/site-config';

describe('Site configuration & generated media', () => {
  it('exposes the generated hero and team images', () => {
    expect(hotelImages.exteriorHero).toBe('/images/hero-hotel-exterior.jpg');
    expect(hotelImages.teamArrival).toBe('/images/hotel-team-arrival.jpg');
  });

  it('merges partial config updates while preserving defaults', () => {
    const updated = mergeSiteConfig({
      brand: { hotelName: 'Mirante Lisboa' },
      theme: { accentPreset: 'brass' },
    });

    expect(updated.brand.hotelName).toBe('Mirante Lisboa');
    expect(updated.brand.hotelCity).toBe(DEFAULT_SITE_CONFIG.brand.hotelCity);
    expect(updated.theme.accentPreset).toBe('brass');
    expect(ACCENT_PRESETS[updated.theme.accentPreset]).toBeDefined();
  });

  it('falls back to defaults on invalid config input', () => {
    expect(mergeSiteConfig(null)).toEqual(DEFAULT_SITE_CONFIG);
    expect(mergeSiteConfig({ theme: { accentPreset: 'invalid-preset' } })).toEqual(
      DEFAULT_SITE_CONFIG,
    );
  });
});
