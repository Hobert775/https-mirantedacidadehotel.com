import { describe, expect, it } from 'vitest';
import { HOTEL_CITY, HOTEL_NAME } from '@/components/hotel/hotel-context';

describe('Hotel identity', () => {
  it('uses the complete public hotel name', () => {
    expect(HOTEL_NAME).toBe('Mirante da Cidade Hotel');
  });

  it('uses the confirmed Portuguese city', () => {
    expect(HOTEL_CITY).toBe('Lisbon');
  });
});
