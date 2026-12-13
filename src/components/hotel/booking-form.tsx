import { useState, type FormEvent } from 'react';
import { CalendarDays, ArrowUpRight } from 'lucide-react';
import { useHotel } from './hotel-context';

export function validateStay(arrival: string, departure: string): 'missing' | 'order' | null {
  if (!arrival || !departure) return 'missing';
  if (departure <= arrival) return 'order';
  return null;
}

export function BookingForm({ compact = false }: { compact?: boolean }) {
  const { t, siteConfig } = useHotel();
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [message, setMessage] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const issue = validateStay(arrival, departure);
    if (issue === 'missing') {
      setMessage(t('Please choose arrival and departure dates.', 'Escolha as datas de chegada e partida.'));
      return;
    }
    if (issue === 'order') {
      setMessage(t('Departure must be after arrival.', 'A partida deve ser posterior à chegada.'));
      return;
    }
    if (
      siteConfig.operations.bookingMode === 'external' &&
      /^https?:\/\//i.test(siteConfig.operations.bookingExternalUrl.trim())
    ) {
      window.open(siteConfig.operations.bookingExternalUrl.trim(), '_blank', 'noopener,noreferrer');
      setMessage(t('Opening your booking engine in a new tab.', 'A abrir o motor de reservas num novo separador.'));
      return;
    }
    setMessage(t('Your dates are ready. This is a reservation preview; live availability and payment are not connected yet. No reservation has been made.', 'As suas datas estão prontas. Esta é uma pré-visualização; a disponibilidade e o pagamento ainda não estão ligados. Não foi efetuada qualquer reserva.'));
  }

  return <div className={compact ? 'booking-wrap compact' : 'booking-wrap'}>
    <form className="booking-form" onSubmit={submit} noValidate>
      <div className="booking-intro">
        <span className="eyebrow">{t('RESERVATIONS', 'RESERVAS')}</span>
        <span>{t('Your Lisbon stay', 'A sua estadia em Lisboa')}</span>
      </div>
      <label>
        <span>{t('ARRIVAL', 'CHEGADA')}<CalendarDays size={13}/></span>
        <input type="date" aria-label={t('Arrival date', 'Data de chegada')} value={arrival} onChange={event => setArrival(event.target.value)}/>
      </label>
      <label>
        <span>{t('DEPARTURE', 'PARTIDA')}<CalendarDays size={13}/></span>
        <input type="date" aria-label={t('Departure date', 'Data de partida')} value={departure} onChange={event => setDeparture(event.target.value)}/>
      </label>
      <label>
        <span>{t('GUESTS', 'HÓSPEDES')}</span>
        <select aria-label={t('Number of guests', 'Número de hóspedes')} defaultValue="2">
          <option value="1">{t('1 guest', '1 hóspede')}</option>
          <option value="2">{t('2 guests', '2 hóspedes')}</option>
          <option value="3">{t('3 guests', '3 hóspedes')}</option>
          <option value="4">{t('4 guests', '4 hóspedes')}</option>
        </select>
      </label>
      <button type="submit" className="button-primary">{t('Preview your stay', 'Pré-visualizar estadia')}<ArrowUpRight size={16}/></button>
    </form>
    <p className="booking-disclaimer">{t('Reservation preview only — no booking or payment will be made.', 'Apenas uma pré-visualização — não será efetuada qualquer reserva ou pagamento.')}</p>
    {message && <p className="booking-message" role="status">{message}</p>}
  </div>;
}
