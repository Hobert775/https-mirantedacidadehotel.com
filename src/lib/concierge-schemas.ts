import { z } from 'zod';

export const conciergeMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().trim().min(1).max(2000),
});

export const askConciergeInputSchema = z.object({
  language: z.enum(['en', 'pt']),
  messages: z.array(conciergeMessageSchema).min(1).max(12),
});

export const guestEnquiryInputSchema = z.object({
  language: z.enum(['en', 'pt']),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  topic: z.string().trim().max(120).optional().default(''),
  arrival: z.string().trim().max(32).optional().default(''),
  departure: z.string().trim().max(32).optional().default(''),
  guests: z.string().trim().max(32).optional().default(''),
  message: z.string().trim().min(5).max(2000),
});

export type ConciergeMessage = z.infer<typeof conciergeMessageSchema>;
export type AskConciergeInput = z.infer<typeof askConciergeInputSchema>;
export type GuestEnquiryInput = z.infer<typeof guestEnquiryInputSchema>;
