import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageSquare, Send, Sparkles, X, ArrowUpRight } from 'lucide-react';
import { useHotel, HOTEL_NAME } from './hotel-context';
import { askHotelConcierge, submitGuestEnquiry } from '@/lib/concierge.server';
import type { ConciergeMessage } from '@/lib/concierge-schemas';

type HelperTab = 'ask' | 'enquiry';

const QUICK_PROMPTS = [
  {
    en: 'What rooms and rates are available?',
    pt: 'Que quartos e tarifas estão disponíveis?',
  },
  {
    en: 'Tell me about dining and the rooftop.',
    pt: 'Fale-me sobre a gastronomia e o terraço.',
  },
  {
    en: 'What wellness experiences do you offer?',
    pt: 'Que experiências de bem-estar oferecem?',
  },
  {
    en: 'Is live booking or the address confirmed yet?',
    pt: 'As reservas diretas ou a morada já estão confirmadas?',
  },
] as const;

export function ConciergeHelper() {
  const { t, language, siteConfig } = useHotel();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<HelperTab>('ask');

  const [messages, setMessages] = useState<ConciergeMessage[]>([]);
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [guests, setGuests] = useState('2');
  const [enquiryText, setEnquiryText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [enquiryStatus, setEnquiryStatus] = useState<{
    kind: 'error' | 'success';
    text: string;
  } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    if (!siteConfig.operations.conciergeEnabled) return null;

  return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, asking]);

  async function sendQuestion(promptText: string) {
    const trimmed = promptText.trim();
    if (!trimmed || asking) return;

    const nextMessages: ConciergeMessage[] = [
      ...messages,
      { role: 'user', content: trimmed },
    ];
    setMessages(nextMessages);
    setQuestion('');
    setAsking(true);

    try {
      const result = await askHotelConcierge({
        data: { language, messages: nextMessages.slice(-10) },
      });
      setMessages([
        ...nextMessages,
        {
          role: 'assistant',
          content: result.ok ? result.reply : result.message,
        },
      ]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: 'assistant',
          content: t(
            'Unable to reach the concierge right now. Please pass your enquiry directly to our team.',
            'Não foi possível contactar o assistente neste momento. Por favor, envie o seu pedido diretamente à equipa.',
          ),
        },
      ]);
    } finally {
      setAsking(false);
    }
  }

  function handleAskSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendQuestion(question);
  }

  function switchToEnquiry() {
    if (!enquiryText.trim()) {
      const lastUserMessage = messages.toReversed().find((item) => item.role === 'user');
      if (lastUserMessage) setEnquiryText(lastUserMessage.content);
    }
    setEnquiryStatus(null);
    setTab('enquiry');
  }

  async function handleEnquirySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = enquiryText.trim();

    if (trimmedName.length < 2) {
      setEnquiryStatus({
        kind: 'error',
        text: t('Please enter your name.', 'Por favor, indique o seu nome.'),
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEnquiryStatus({
        kind: 'error',
        text: t('Please enter a valid email address.', 'Por favor, indique um email válido.'),
      });
      return;
    }

    if (trimmedMessage.length < 5) {
      setEnquiryStatus({
        kind: 'error',
        text: t(
          'Please include a short message for our team.',
          'Por favor, escreva uma breve mensagem para a nossa equipa.',
        ),
      });
      return;
    }

    setSubmitting(true);
    setEnquiryStatus(null);

    try {
      const result = await submitGuestEnquiry({
        data: {
          language,
          name: trimmedName,
          email: trimmedEmail,
          topic: 'Hotel Concierge Enquiry',
          arrival,
          departure,
          guests,
          message: trimmedMessage,
        },
      });

      if (!result.ok) {
        setEnquiryStatus({ kind: 'error', text: result.message });
        return;
      }

      setEnquiryStatus({
        kind: 'success',
        text: result.delivered
          ? t(
              `Thank you, ${trimmedName}. Your enquiry (${result.referenceId}) has been passed to the ${HOTEL_NAME} team.`,
              `Obrigado, ${trimmedName}. O seu pedido (${result.referenceId}) foi enviado para a equipa do ${HOTEL_NAME}.`,
            )
          : t(
              `Enquiry recorded (${result.referenceId}). Email delivery awaits hotel team configuration (RESEND_API_KEY & HOTEL_ENQUIRY_EMAIL).`,
              `Pedido registado (${result.referenceId}). O envio por email aguarda configuração da equipa do hotel (RESEND_API_KEY e HOTEL_ENQUIRY_EMAIL).`,
            ),
      });
      setEnquiryText('');
    } catch {
      setEnquiryStatus({
        kind: 'error',
        text: t(
          'Could not send your enquiry right now. Please try again.',
          'Não foi possível enviar o seu pedido neste momento. Por favor, tente novamente.',
        ),
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (!siteConfig.operations.conciergeEnabled) return null;

  return (
    <div className="concierge-root">
      {open && (
        <section
          className="concierge-panel"
          role="dialog"
          aria-label={t('Hotel concierge helper', 'Assistente do hotel')}
        >
          <header className="concierge-header">
            <div>
              <p className="eyebrow">{HOTEL_NAME.toUpperCase()}</p>
              <h2>{t('Guest Concierge', 'Concierge de Hóspedes')}</h2>
            </div>
            <button
              type="button"
              className="concierge-close"
              aria-label={t('Close concierge', 'Fechar assistente')}
              onClick={() => setOpen(false)}
            >
              <X size={18} />
            </button>
          </header>

          <div className="concierge-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'ask'}
              className={tab === 'ask' ? 'concierge-tab active' : 'concierge-tab'}
              onClick={() => setTab('ask')}
            >
              <Sparkles size={14} />
              {t('Ask a question', 'Fazer pergunta')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'enquiry'}
              className={tab === 'enquiry' ? 'concierge-tab active' : 'concierge-tab'}
              onClick={switchToEnquiry}
            >
              <Send size={14} />
              {t('Pass to team', 'Enviar à equipa')}
            </button>
          </div>

          {tab === 'ask' ? (
            <div className="concierge-body">
              <div className="concierge-messages">
                <div className="concierge-bubble assistant">
                  {t(
                    `Welcome to ${HOTEL_NAME}. Ask about our rooms, dining, wellness, or Lisbon guide — or pass an enquiry directly to our team.`,
                    `Bem-vindo ao ${HOTEL_NAME}. Pergunte sobre os nossos quartos, gastronomia, bem-estar ou guia de Lisboa — ou envie um pedido diretamente à nossa equipa.`,
                  )}
                </div>

                {messages.length === 0 && (
                  <div className="concierge-prompts">
                    {QUICK_PROMPTS.map((item) => {
                      const label = t(item.en, item.pt);
                      if (!siteConfig.operations.conciergeEnabled) return null;

  return (
                        <button
                          key={item.en}
                          type="button"
                          className="concierge-chip"
                          onClick={() => void sendQuestion(label)}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {messages.map((item, index) => (
                  <div
                    key={`${item.role}-${index}`}
                    className={`concierge-bubble ${item.role}`}
                  >
                    {item.content}
                  </div>
                ))}

                {asking && (
                  <div className="concierge-bubble assistant">
                    {t('Checking hotel information…', 'A consultar as informações do hotel…')}
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="concierge-handoff">
                <button type="button" className="text-link" onClick={switchToEnquiry}>
                  {t('Pass enquiry to our team', 'Enviar pedido à nossa equipa')}
                  <ArrowUpRight size={14} />
                </button>
              </div>

              <form className="concierge-input-row" onSubmit={handleAskSubmit}>
                <input
                  type="text"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder={t('Ask about rooms, dining, Lisbon…', 'Pergunte sobre quartos, mesa, Lisboa…')}
                  aria-label={t('Your question', 'A sua pergunta')}
                />
                <button
                  type="submit"
                  className="button-primary"
                  disabled={asking || question.trim().length === 0}
                  aria-label={t('Send question', 'Enviar pergunta')}
                >
                  <Send size={15} />
                </button>
              </form>
            </div>
          ) : (
            <form className="concierge-enquiry-form" onSubmit={handleEnquirySubmit} noValidate>
              <label>
                <span>{t('NAME', 'NOME')}</span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t('Your name', 'O seu nome')}
                />
              </label>
              <label>
                <span>{t('EMAIL', 'EMAIL')}</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="guest@example.com"
                />
              </label>
              <div className="concierge-dates">
                <label>
                  <span>{t('ARRIVAL (OPTIONAL)', 'CHEGADA (OPCIONAL)')}</span>
                  <input
                    type="date"
                    value={arrival}
                    onChange={(event) => setArrival(event.target.value)}
                  />
                </label>
                <label>
                  <span>{t('DEPARTURE (OPTIONAL)', 'PARTIDA (OPCIONAL)')}</span>
                  <input
                    type="date"
                    value={departure}
                    onChange={(event) => setDeparture(event.target.value)}
                  />
                </label>
              </div>
              <label>
                <span>{t('GUESTS', 'HÓSPEDES')}</span>
                <select value={guests} onChange={(event) => setGuests(event.target.value)}>
                  <option value="1">{t('1 guest', '1 hóspede')}</option>
                  <option value="2">{t('2 guests', '2 hóspedes')}</option>
                  <option value="3">{t('3 guests', '3 hóspedes')}</option>
                  <option value="4">{t('4 guests', '4 hóspedes')}</option>
                </select>
              </label>
              <label>
                <span>{t('ENQUIRY', 'PEDIDO')}</span>
                <textarea
                  rows={3}
                  value={enquiryText}
                  onChange={(event) => setEnquiryText(event.target.value)}
                  placeholder={t(
                    'Share your dates, room preference, or question for our team…',
                    'Partilhe datas, preferência de quarto ou questão para a nossa equipa…',
                  )}
                />
              </label>
              {enquiryStatus && (
                <p
                  role="status"
                  className={
                    enquiryStatus.kind === 'error'
                      ? 'concierge-status error'
                      : 'concierge-status success'
                  }
                >
                  {enquiryStatus.text}
                </p>
              )}
              <button type="submit" className="button-primary" disabled={submitting}>
                {submitting
                  ? t('Sending…', 'A enviar…')
                  : t('Send enquiry to team', 'Enviar pedido à equipa')}
                <ArrowUpRight size={15} />
              </button>
            </form>
          )}
        </section>
      )}

      <button
        type="button"
        className="concierge-trigger"
        aria-expanded={open}
        aria-label={t('Open guest concierge', 'Abrir assistente de hóspedes')}
        onClick={() => setOpen((current) => !current)}
      >
        <MessageSquare size={16} />
        <span>{t('Concierge', 'Concierge')}</span>
      </button>
    </div>
  );
}
