import { describe, expect, it } from 'vitest';
import { validateStay } from '@/components/hotel/booking-form';
describe('Reservation preview', () => {
  it('requires both dates', () => { expect(validateStay('', '2027-03-04')).toBe('missing'); expect(validateStay('2027-03-03', '')).toBe('missing'); });
  it('requires departure after arrival', () => { expect(validateStay('2027-03-04', '2027-03-03')).toBe('order'); expect(validateStay('2027-03-04', '2027-03-04')).toBe('order'); });
  it('accepts a later departure', () => { expect(validateStay('2027-03-04', '2027-03-06')).toBeNull(); });
});
