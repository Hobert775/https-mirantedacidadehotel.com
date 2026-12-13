import { describe, expect, it } from 'vitest';
import { buildConciergeSystemPrompt, HOTEL_FACTS } from '@/lib/hotel-knowledge';
import { askConciergeInputSchema, guestEnquiryInputSchema } from '@/lib/concierge-schemas';

describe('Hotel concierge knowledge & validation', () => {
  it('grounds the system prompt in Mirante da Cidade Hotel facts', () => {
    const enPrompt = buildConciergeSystemPrompt('en');
    const ptPrompt = buildConciergeSystemPrompt('pt');

    expect(enPrompt).toContain(HOTEL_FACTS.name);
    expect(enPrompt).toContain('From €319 per room, per night');
    expect(enPrompt).toContain('English');
    expect(ptPrompt).toContain('Portuguese (Portugal)');
  });

  it('validates concierge chat payloads', () => {
    const valid = askConciergeInputSchema.safeParse({
      language: 'pt',
      messages: [{ role: 'user', content: 'Qual é o preço do Quarto Cidade?' }],
    });
    expect(valid.success).toBe(true);

    const empty = askConciergeInputSchema.safeParse({
      language: 'en',
      messages: [],
    });
    expect(empty.success).toBe(false);
  });

  it('validates guest enquiry payloads', () => {
    const valid = guestEnquiryInputSchema.safeParse({
      language: 'en',
      name: 'Maria Silva',
      email: 'maria@example.com',
      message: 'Could you share availability for two nights in May?',
    });
    expect(valid.success).toBe(true);

    const badEmail = guestEnquiryInputSchema.safeParse({
      language: 'en',
      name: 'Maria Silva',
      email: 'not-an-email',
      message: 'Hello team',
    });
    expect(badEmail.success).toBe(false);
  });
});
