import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import {
  askConciergeInputSchema,
  guestEnquiryInputSchema,
  type GuestEnquiryInput,
} from './concierge-schemas';
import { buildConciergeSystemPrompt, HOTEL_FACTS } from './hotel-knowledge';

const AI_GATEWAY_URL = 'https://ai.gateway.lovable.dev/v1/chat/completions';
const DEFAULT_GATEWAY_MODEL = 'google/gemini-2.5-flash';

const gatewayResponseSchema = z.object({
  choices: z
    .array(
      z.object({
        message: z
          .object({
            content: z.string().nullable().optional(),
          })
          .optional(),
      }),
    )
    .optional(),
});

export type AskConciergeResult =
  | { ok: true; reply: string }
  | { ok: false; code: 'missing_key' | 'gateway_error'; message: string };

export type SubmitEnquiryResult =
  | {
      ok: true;
      referenceId: string;
      delivered: boolean;
      channel: 'resend' | 'webhook' | 'pending_setup';
    }
  | { ok: false; message: string };

function readEnv(name: string): string | undefined {
  if (typeof process === 'undefined' || !process.env) return undefined;
  const value = process.env[name];
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined;
}

function formatEnquiryText(enquiry: GuestEnquiryInput, referenceId: string): string {
  return [
    `Hotel: ${HOTEL_FACTS.name} (${HOTEL_FACTS.city})`,
    `Reference: ${referenceId}`,
    `Language: ${enquiry.language.toUpperCase()}`,
    `Guest Name: ${enquiry.name}`,
    `Guest Email: ${enquiry.email}`,
    enquiry.topic ? `Topic: ${enquiry.topic}` : null,
    enquiry.arrival ? `Arrival: ${enquiry.arrival}` : null,
    enquiry.departure ? `Departure: ${enquiry.departure}` : null,
    enquiry.guests ? `Guests: ${enquiry.guests}` : null,
    '',
    'Message:',
    enquiry.message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}

export const askHotelConcierge = createServerFn({ method: 'POST' })
  .inputValidator((raw: unknown) => askConciergeInputSchema.parse(raw))
  .handler(async ({ data }): Promise<AskConciergeResult> => {
    const apiKey = readEnv('LOVABLE_API_KEY');
    if (!apiKey) {
      return {
        ok: false,
        code: 'missing_key',
        message:
          data.language === 'pt'
            ? 'O assistente de IA aguarda a configuração da chave LOVABLE_API_KEY no servidor. Entretanto, pode enviar o seu pedido diretamente à equipa.'
            : 'The AI concierge is awaiting the server LOVABLE_API_KEY configuration. You can still pass your enquiry directly to our team.',
      };
    }

    const model = readEnv('LOVABLE_AI_MODEL') ?? DEFAULT_GATEWAY_MODEL;
    const systemPrompt = buildConciergeSystemPrompt(data.language);

    try {
      const response = await fetch(AI_GATEWAY_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          temperature: 0.3,
          max_tokens: 450,
          messages: [
            { role: 'system', content: systemPrompt },
            ...data.messages.map((item) => ({ role: item.role, content: item.content })),
          ],
        }),
      });

      if (!response.ok) {
        console.error(`AI Gateway returned ${response.status}`);
        return {
          ok: false,
          code: 'gateway_error',
          message:
            data.language === 'pt'
              ? 'Não foi possível obter resposta neste momento. Por favor, envie o seu pedido à equipa.'
              : 'Unable to reach the concierge service right now. Please pass your enquiry to our team.',
        };
      }

      const rawJson: unknown = await response.json();
      const parsed = gatewayResponseSchema.safeParse(rawJson);
      const reply = parsed.success ? parsed.data.choices?.[0]?.message?.content?.trim() : undefined;

      if (!reply) {
        return {
          ok: false,
          code: 'gateway_error',
          message:
            data.language === 'pt'
              ? 'Não recebi uma resposta válida. Pode enviar o seu pedido diretamente à equipa.'
              : 'No response was returned. Please feel free to pass your enquiry directly to our team.',
        };
      }

      return { ok: true, reply };
    } catch (error) {
      console.error('AI Gateway request failed', error);
      return {
        ok: false,
        code: 'gateway_error',
        message:
          data.language === 'pt'
            ? 'Ocorreu um erro ao contactar o assistente. Pode enviar o seu pedido diretamente à equipa.'
            : 'An error occurred while contacting the concierge. You can pass your enquiry directly to our team.',
      };
    }
  });

export const submitGuestEnquiry = createServerFn({ method: 'POST' })
  .inputValidator((raw: unknown) => guestEnquiryInputSchema.parse(raw))
  .handler(async ({ data }): Promise<SubmitEnquiryResult> => {
    const referenceId = `MDC-${Date.now().toString(36).toUpperCase()}`;
    const bodyText = formatEnquiryText(data, referenceId);

    const resendKey = readEnv('RESEND_API_KEY');
    const recipientEmail = readEnv('HOTEL_ENQUIRY_EMAIL');
    const fromEmail = readEnv('HOTEL_FROM_EMAIL') ?? 'Mirante da Cidade Hotel <onboarding@resend.dev>';

    if (resendKey && recipientEmail) {
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [recipientEmail],
            reply_to: data.email,
            subject: `[${HOTEL_FACTS.name}] Guest enquiry ${referenceId} — ${data.name}`,
            text: bodyText,
          }),
        });

        if (res.ok) {
          return { ok: true, referenceId, delivered: true, channel: 'resend' };
        }
        console.error(`Resend email delivery failed with status ${res.status}`);
      } catch (error) {
        console.error('Resend email delivery error', error);
      }
    }

    const webhookUrl = readEnv('ENQUIRY_WEBHOOK_URL');
    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            referenceId,
            receivedAt: new Date().toISOString(),
            ...data,
          }),
        });

        if (res.ok) {
          return { ok: true, referenceId, delivered: true, channel: 'webhook' };
        }
        console.error(`Enquiry webhook failed with status ${res.status}`);
      } catch (error) {
        console.error('Enquiry webhook error', error);
      }
    }

    console.info(`Guest enquiry captured (${referenceId}) awaiting email/webhook delivery config.`);
    return {
      ok: true,
      referenceId,
      delivered: false,
      channel: 'pending_setup',
    };
  });
