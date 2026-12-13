import { Link, useHydrated } from '@tanstack/react-router';
import { ArrowUpRight, Menu, X, MapPin, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { HOTEL_NAME, useHotel } from './hotel-context';

export const navigation = [
  { to: '/rooms', en: 'Stay', pt: 'Estadia' },
  { to: '/dining', en: 'Dine', pt: 'Gastronomia' },
  { to: '/wellness', en: 'Wellness', pt: 'Bem-estar' },
  { to: '/experiences', en: 'Experiences', pt: 'Experiências' },
  { to: '/neighborhood', en: 'Lisbon', pt: 'Lisboa' },
  { to: '/about', en: 'Our Story', pt: 'A Nossa História' },
] satisfies { to: '/rooms' | '/dining' | '/wellness' | '/experiences' | '/neighborhood' | '/about'; en: string; pt: string }[];

function Wordmark({ onClick, hotelName }: { onClick?: () => void; hotelName: string }) {
  const parts = hotelName.trim().split(/\s+/);
  const firstWord = parts[0] ?? 'MIRANTE';
  const restWords = parts.slice(1).join(' ') || 'DA CIDADE HOTEL';
  return <Link to="/" className="wordmark" aria-label={`${hotelName} home`} onClick={onClick}>
    <span>{firstWord.toUpperCase()}</span><small>{restWords.toUpperCase()}</small>
  </Link>;
}

export function HotelHeader() {
  const { t, language, setLanguage, siteConfig } = useHotel();
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  return <>
    <a className="skip-link" href="#main-content">{t('Skip to content', 'Saltar para o conteúdo')}</a>
    <div className="topline">
      <span><MapPin size={11}/> {siteConfig.brand.hotelCity.toUpperCase()}, PORTUGAL</span>
      <span className="topline-center">{t(siteConfig.brand.taglineEn, siteConfig.brand.taglinePt)}</span>
      <Link to="/contact">{t('Contact & getting here', 'Contactos & como chegar')}<ArrowUpRight size={11}/></Link>
    </div>
    <header className="hotel-header">
      <Wordmark hotelName={siteConfig.brand.hotelName} onClick={() => setOpen(false)}/>
      <nav className="desktop-nav" aria-label={t('Main navigation', 'Navegação principal')}>
        {navigation.map(item => <Link key={item.to} to={item.to} activeProps={{ className: 'nav-active' }}>{t(item.en, item.pt)}</Link>)}
      </nav>
      <div className="header-actions">
        <button className="language-button" aria-label={t('Switch to Portuguese', 'Switch to English')} onClick={() => setLanguage(language === 'en' ? 'pt' : 'en')}>{language.toUpperCase()}<span> / {language === 'en' ? 'PT' : 'EN'}</span></button>
        <Link to="/book" className="button-light header-reserve">{t('Book your stay', 'Reserve a sua estadia')}<ArrowUpRight size={14}/></Link>
        <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" data-testid={hydrated ? 'ready-menu' : 'loading-menu'} onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
    </header>
    {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
      {navigation.map(item => <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>{t(item.en, item.pt)}<ArrowUpRight size={18}/></Link>)}
      <Link to="/gallery" onClick={() => setOpen(false)}>{t('Gallery', 'Galeria')}<ArrowUpRight size={18}/></Link>
      <Link to="/contact" onClick={() => setOpen(false)}>{t('Contact', 'Contactos')}<ArrowUpRight size={18}/></Link>
    </nav>}
  </>;
}

export function HotelFooter() {
  const { t, siteConfig } = useHotel();
  return <>
    <section className="reserve-section">
      <p className="eyebrow">{t('YOUR LISBON PERSPECTIVE', 'A SUA PERSPETIVA DE LISBOA')}</p>
      <h2>{t('Stay above it all.', 'Fique acima de tudo.')}</h2>
      <p>{t('Make a little room for a slower stay.', 'Dê espaço a uma estadia mais tranquila.')}</p>
      <Link className="button-light" to="/book">{t('Reserve your stay', 'Reserve a sua estadia')}<ArrowUpRight size={16}/></Link>
    </section>
    <footer className="hotel-footer">
      <div className="footer-top">
        <div className="footer-brand"><Wordmark hotelName={siteConfig.brand.hotelName}/><p>{t('A quieter way to see the city.', 'Uma forma mais tranquila de ver a cidade.')}</p><span className="footer-location">{siteConfig.brand.hotelCity}, Portugal</span><Link to="/contact" className="text-link">{t('Contact the hotel', 'Contactar o hotel')}<ArrowUpRight size={13}/></Link></div>
        <div className="footer-links"><p className="eyebrow">{t('EXPLORE', 'EXPLORAR')}</p>{navigation.slice(0, 4).map(item => <Link key={item.to} to={item.to}>{t(item.en, item.pt)}</Link>)}</div>
        <div className="footer-links"><p className="eyebrow">{t('DISCOVER', 'DESCOBRIR')}</p><Link to="/about">{t('Our story', 'A nossa história')}</Link><Link to="/neighborhood">{t('Lisbon guide', 'Guia de Lisboa')}</Link><Link to="/gallery">{t('Gallery', 'Galeria')}</Link><Link to="/contact">{t('Contact & directions', 'Contactos & direções')}</Link></div>
        <div className="newsletter"><p className="eyebrow">{t('A NOTE FROM LISBON', 'NOTÍCIAS DE LISBOA')}</p><p>{t('Seasonal stories. Local discoveries. A reason to return.', 'Histórias da estação. Descobertas locais. Um motivo para voltar.')}</p><Link className="newsletter-link" to="/contact">{t('Stay in touch', 'Fique em contacto')}<ArrowRight size={18}/></Link><small>{t('Newsletter subscriptions will open at launch.', 'As subscrições da newsletter abrem no lançamento.')}</small></div>
      </div>
      <div className="footer-bottom"><span>© {siteConfig.brand.hotelName} · {t('Website concept', 'Conceito de website')}</span><div><Link to="/privacy">{t('Privacy & cookies', 'Privacidade & cookies')}</Link> · <a href="/admin">{t('Admin', 'Admin')}</a></div><span>EN / PT</span></div>
    </footer>
    <Link to="/book" className="mobile-booking">{t('Reserve your stay', 'Reserve a sua estadia')}<ArrowUpRight size={17}/></Link>
  </>;
}
