import { Link } from '@tanstack/react-router';
import { ArrowDown, ArrowUpRight, MoveRight } from 'lucide-react';
import { useHotel, HOTEL_NAME } from './hotel-context';
import { BookingForm } from './booking-form';
import { CinematicMedia } from './cinematic-media';
import { hotelImages, hotelVideos } from './hotel-media';

const roomCards = [
  { name: 'The City Room', pt: 'O Quarto Cidade', image: 'room', note: 'From €319 / night', ptNote: 'Desde 319 € / noite', description: 'Natural textures, soft morning light, and a calm view over Lisbon.', ptDescription: 'Texturas naturais, luz suave e uma vista tranquila sobre Lisboa.' },
  { name: 'The Terrace Suite', pt: 'A Suite Terraço', image: 'suite', note: 'Rate on request', ptNote: 'Tarifa sob consulta', description: 'A private balcony, considered interiors, and room to linger.', ptDescription: 'Varanda privada, interiores cuidados e espaço para ficar.' },
  { name: 'The Mirante Suite', pt: 'A Suite Mirante', image: 'terrace', note: 'Rate on request', ptNote: 'Tarifa sob consulta', description: 'Our broadest perspective, with an elegant separate living space.', ptDescription: 'A nossa perspetiva mais ampla, com uma sala de estar separada.' },
] as const;

export function HomePage() {
  const { t, siteConfig } = useHotel();
  const { brand, hero, team, rooms, sections } = siteConfig;

  return <main id="main-content">
    <section className="home-hero">
      {hero.mediaMode === 'image' ? (
        <img
          className="hero-media"
          src={hotelImages[hero.imageKey]}
          alt={t(`${brand.hotelName} exterior in ${brand.hotelCity}`, `Exterior do ${brand.hotelName} em ${brand.hotelCity}`)}
          width={1792}
          height={1008}
          fetchPriority="high"
        />
      ) : (
        <CinematicMedia src={hotelVideos.arrival} poster={hotelImages[hero.imageKey]} alt={t('A golden-hour rooftop terrace above Lisbon and the Tagus — AI concept image', 'Um terraço ao pôr do sol sobre Lisboa e o Tejo — imagem conceptual de IA')} eager/>
      )}
      <div className="hero-shade"/>
      <div className="hero-content">
        <p className="eyebrow"><span className="little-line"/>{brand.hotelName.toUpperCase()}</p>
        <h1>{t(hero.titleEn, hero.titlePt)}<br/><em>{t(hero.italicEn, hero.italicPt)}</em></h1>
        <p>{t(hero.subtitleEn, hero.subtitlePt)}</p>
        <Link to="/about" className="hero-link">{t(hero.ctaEn, hero.ctaPt)}<ArrowUpRight size={17}/></Link>
      </div>
      <div className="hero-bottom">
        <a href="#welcome"><ArrowDown size={15}/>{t('SCROLL TO DISCOVER', 'DESÇA PARA DESCOBRIR')}</a>
        {brand.showConceptNotice && <span className="hero-media-note">{hero.mediaMode === 'image' ? t('AI-GENERATED EDITORIAL HERO', 'IMAGEM HERO EDITORIAL GERADA POR IA') : t('AI-GENERATED CONCEPT FILM', 'VÍDEO CONCEPTUAL GERADO POR IA')}</span>}
        <span>{brand.coordinates}</span>
      </div>
    </section>

    {sections.bookingBar && <BookingForm compact/>}

    <section id="welcome" className="intro-section">
      <div className="intro-kicker">
        <span className="eyebrow">{t('A NEW LISBON PERSPECTIVE', 'UMA NOVA PERSPETIVA DE LISBOA')}</span>
        <div className="viewpoint-mark" aria-hidden="true">m<span>⌒</span></div>
      </div>
      <div className="intro-copy">
        <h2>{t('In the heart of Lisbon.', 'No coração de Lisboa.')}<br/><em>{t('Above the everyday.', 'Acima do quotidiano.')}</em></h2>
        <div className="intro-body">
          <p>{t('Mirante means viewpoint. Mirante da Cidade Hotel is conceived as an intimate urban retreat where Lisbon feels close, yet the pace is entirely your own.', 'Mirante significa um lugar de onde se vê mais longe. O Mirante da Cidade Hotel é concebido como um refúgio urbano íntimo, onde Lisboa está perto e o ritmo é inteiramente seu.')}</p>
          <p>{t('Warm limestone. Hand-finished wood. Breakfast overlooking the terracotta roofs. Every detail begins with a sense of place and ends with how it makes you feel.', 'Calcário claro. Madeira trabalhada à mão. Pequeno-almoço sobre os telhados de terracota. Cada detalhe começa com um sentido de lugar e termina na forma como o faz sentir.')}</p>
        </div>
        <div className="intro-links">
          <Link className="text-link" to="/about">{t('Our story', 'A nossa história')}<MoveRight size={19}/></Link>
          <Link className="text-link" to="/contact">{t('Find us in Lisbon', 'Encontre-nos em Lisboa')}<MoveRight size={19}/></Link>
        </div>
      </div>
    </section>

    {sections.editorialCards && <section className="editorial-links" aria-label={t('Discover the hotel', 'Descubra o hotel')}>
      {[
        { to: '/dining', image: hotelImages.dining, title: 'The Portuguese table', pt: 'A mesa portuguesa', label: 'DINE', ptLabel: 'GASTRONOMIA' },
        { to: '/neighborhood', image: hotelImages.neighborhood, title: 'Lisbon, intimately', pt: 'Lisboa, de perto', label: 'DESTINATION', ptLabel: 'DESTINO' },
        { to: '/wellness', image: hotelImages.wellness, title: 'Time to restore', pt: 'Tempo para restaurar', label: 'WELLNESS', ptLabel: 'BEM-ESTAR' },
      ].map(item => <Link to={item.to} key={item.to} className="editorial-link-card">
        <img src={item.image} alt={t(item.title + ' — concept image', item.pt + ' — imagem conceptual')} width={1472} height={1104} loading="lazy"/>
        <div className="editorial-card-shade"/>
        <div><span>{t(item.label, item.ptLabel)}</span><h3>{t(item.title, item.pt)}</h3></div>
        <ArrowUpRight size={22}/>
      </Link>)}
    </section>}

    <section className="rooms-section section-space">
      <div className="section-heading">
        <div><p className="eyebrow">{t('STAY AT YOUR OWN PACE', 'FIQUE AO SEU RITMO')}</p><h2>{t('Rooms with a', 'Quartos com uma')} <em>{t('sense of Lisbon.', 'alma lisboeta.')}</em></h2></div>
        <Link className="text-link" to="/rooms">{t('All rooms & suites', 'Todos os quartos & suites')}<ArrowUpRight size={16}/></Link>
      </div>
      <div className="room-grid">
        {rooms.map(item => <Link to="/rooms" key={item.id} className="room-card">
          <div className="image-frame"><img src={hotelImages[item.imageKey]} alt={t(item.nameEn + ' concept', item.namePt + ' — conceito')} width={1472} height={1104} loading="lazy"/><span className="image-arrow"><ArrowUpRight size={21}/></span></div>
          <div className="room-title"><h3>{t(item.nameEn, item.namePt)}</h3><span>{t(item.rateEn, item.ratePt)}</span></div>
          <p>{t(item.descriptionEn, item.descriptionPt)}</p>
        </Link>)}
      </div>
    </section>

    {team.enabled && <section className="destination-feature">
      <div className="destination-copy">
        <p className="eyebrow">{t(team.eyebrowEn, team.eyebrowPt)}</p>
        <h2>{t(team.titleEn, team.titlePt)}</h2>
        <p>{t(team.bodyEn, team.bodyPt)}</p>
        <Link to="/contact" className="text-link">{t('Meet our concierge', 'Contactar a nossa equipa')}<ArrowUpRight size={17}/></Link>
      </div>
      <div className="destination-image"><img src={hotelImages[team.imageKey]} alt={t(`${brand.hotelName} hospitality team welcoming guests at the entrance`, `Equipa do ${brand.hotelName} a receber hóspedes à entrada`)} loading="lazy" width={1472} height={1104}/></div>
    </section>}

    {sections.diningPreview && <section className="dining-preview">
      <div className="dining-image"><img src={hotelImages.dining} alt={t('Portuguese ingredients served outdoors — dining concept', 'Ingredientes portugueses servidos ao ar livre — conceito gastronómico')} loading="lazy" width={1472} height={1104}/></div>
      <div className="dining-copy">
        <p className="eyebrow">{t('AT OUR TABLE', 'À NOSSA MESA')}</p>
        <h2>{t('Portugal,', 'Portugal,')}<br/><em>{t('served with feeling.', 'servido com alma.')}</em></h2>
        <p>{t('Atlantic fish, vegetables from nearby gardens, and wines with a story to tell. Our table follows the seasons and the simple pleasure of eating well.', 'Peixe do Atlântico, legumes de hortas próximas e vinhos com histórias para contar. A nossa mesa segue as estações e o prazer simples de comer bem.')}</p>
        <Link to="/dining" className="text-link">{t('Discover dining', 'Descubra a gastronomia')}<ArrowUpRight size={17}/></Link>
        <span className="dining-note">{t('From the first coffee to the last glass.', 'Do primeiro café ao último copo.')}</span>
      </div>
    </section>}

    {sections.wellnessFeature && <section className="wellness-feature section-space">
      <div className="wellness-film">
        <CinematicMedia src={hotelVideos.wellness} poster={hotelImages.wellness} alt={t('A limestone wellness pool — AI concept image', 'Piscina de bem-estar em pedra calcária — imagem conceptual de IA')}/>
        {brand.showConceptNotice && <span className="film-caption">{t('AI-GENERATED WELLNESS CONCEPT FILM', 'VÍDEO CONCEPTUAL DE BEM-ESTAR GERADO POR IA')}</span>}
      </div>
      <div className="wellness-copy">
        <p className="eyebrow">{t('THE ART OF SLOWING DOWN', 'A ARTE DE ABRANDAR')}</p>
        <h2>{t('Stillness,', 'Serenidade,')}<br/><em>{t('beautifully considered.', 'em cada detalhe.')}</em></h2>
        <p>{t('A quiet pool, restorative rituals, and unhurried mornings. Wellness at Mirante is less about doing more and more about feeling present.', 'Uma piscina tranquila, rituais restauradores e manhãs sem pressa. O bem-estar no Mirante não consiste em fazer mais, mas em estar verdadeiramente presente.')}</p>
        <Link to="/wellness" className="text-link">{t('Explore wellness', 'Explorar bem-estar')}<ArrowUpRight size={17}/></Link>
      </div>
    </section>}

    {sections.destinationFeature && <section className="destination-feature">
      <div className="destination-copy">
        <p className="eyebrow">{t('LISBON, THROUGH A LOCAL LENS', 'LISBOA, COM UM OLHAR LOCAL')}</p>
        <h2>{t('Follow the light.', 'Siga a luz.')}<br/><em>{t('Find your own Lisbon.', 'Descubra a sua Lisboa.')}</em></h2>
        <p>{t('Historic lanes in Alfama. Contemporary galleries. A table that only the locals know. Our Lisbon begins with curiosity and unfolds at your pace.', 'Ruas históricas de Alfama. Galerias contemporâneas. Uma mesa que só os locais conhecem. A nossa Lisboa começa com curiosidade e revela-se ao seu ritmo.')}</p>
        <Link to="/experiences" className="text-link">{t('Explore Lisbon experiences', 'Explorar experiências em Lisboa')}<ArrowUpRight size={17}/></Link>
      </div>
      <div className="destination-image"><img src={hotelImages.neighborhood} alt={t('A quiet tiled Lisbon lane above the Tagus — AI concept image', 'Uma rua tranquila de Lisboa com azulejos e vista para o Tejo — imagem conceptual de IA')} loading="lazy" width={1472} height={1104}/></div>
    </section>}

    {sections.quoteSection && <section className="quote-section">
      <p className="eyebrow">{t('THE MIRANTE WAY', 'A FORMA MIRANTE')}</p>
      <h2>“{t('The river catches the evening light.', 'O rio reflete a luz do entardecer.')}<br/>{t('The city carries on below.', 'A cidade continua lá em baixo.')}<br/><em>{t('Up here, there is nowhere else to be.', 'Aqui em cima, não há outro lugar para estar.')}”</em></h2>
      <span>{t(`A NOTE FROM ${brand.hotelName.toUpperCase()}`, `UMA NOTA DO ${brand.hotelName.toUpperCase()}`)}</span>
    </section>}

    {sections.galleryPreview && <section className="section-space gallery-preview">
      <div className="section-heading"><div><p className="eyebrow">{t('A CLOSER LOOK', 'UM OLHAR MAIS PRÓXIMO')}</p><h2>{t('A glimpse', 'Um olhar')} <em>{t('of Mirante.', 'sobre o Mirante.')}</em></h2></div><Link to="/gallery" className="text-link">{t('View the gallery', 'Ver a galeria')}<ArrowUpRight size={16}/></Link></div>
      <div className="gallery-strip">
        {[hotelImages.exteriorHero, hotelImages.teamArrival, hotelImages.suite, hotelImages.terrace].map((image, index) => <Link to="/gallery" key={image}><img src={image} width={700} height={800} loading="lazy" alt={t(['Exterior hero concept', 'Hotel team concept', 'Suite concept', 'Terrace concept'][index] ?? 'Mirante concept', ['Conceito exterior', 'Conceito equipa do hotel', 'Conceito de suite', 'Conceito de terraço'][index] ?? 'Conceito Mirante')}/></Link>)}
      </div>
      {brand.showConceptNotice && <p className="concept-caption">{t('AI-generated concept imagery and films illustrate the proposed hotel; they are not photographs of an existing property.', 'As imagens e os vídeos conceptuais gerados por IA ilustram o hotel proposto; não são fotografias de uma propriedade existente.')}</p>}
    </section>}
  </main>;
}
