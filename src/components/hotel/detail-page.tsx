import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { HOTEL_NAME, useHotel } from './hotel-context';
import { BookingForm } from './booking-form';
import { hotelImages, type HotelImageKey } from './hotel-media';

export type DetailKind = 'rooms' | 'dining' | 'wellness' | 'experiences' | 'neighborhood' | 'gallery' | 'about' | 'contact' | 'book' | 'privacy';

type DetailContent = {
  title: string;
  pt: string;
  line: string;
  pl: string;
  desc: string;
  pd: string;
  image: HotelImageKey;
  items: string[][];
};

export const details = {
  rooms: { title: 'Rooms & Suites', pt: 'Quartos & Suites', line: 'A room for your own rhythm.', pl: 'Um quarto para o seu ritmo.', desc: 'Natural linen, warm wood, and the light of Lisbon. Places to rest, read, and watch the terracotta rooftops change with the day.', pd: 'Linho natural, madeira e a luz de Lisboa. Lugares para descansar, ler e ver os telhados de terracota mudar com o dia.', image: 'suite', items: [['The City Room', 'O Quarto Cidade', 'A calm retreat with natural textures and a view of the city.', 'Um refúgio com texturas naturais e vista para a cidade.'], ['The Terrace Suite', 'A Suite Terraço', 'A private balcony for slow mornings and golden evenings.', 'Uma varanda privada para manhãs lentas e fins de tarde dourados.'], ['The Mirante Suite', 'A Suite Mirante', 'Space to linger, with a separate living area and a broader Lisbon perspective.', 'Espaço para ficar, com uma sala de estar e uma perspetiva mais ampla de Lisboa.']] },
  dining: { title: 'Dining', pt: 'Gastronomia', line: 'Portugal, at our table.', pl: 'Portugal, à nossa mesa.', desc: 'Seasonal ingredients, thoughtful cooking, and a view worth lingering over. From the first coffee to the last glass.', pd: 'Ingredientes da estação, cozinha cuidada e uma vista para apreciar sem pressa. Do primeiro café ao último copo.', image: 'dining', items: [['A slow breakfast', 'Um pequeno-almoço sem pressa', 'Warm bread, fresh fruit, local cheese, and coffee above the city.', 'Pão quente, fruta fresca, queijo local e café acima da cidade.'], ['The seasonal table', 'A mesa da estação', 'Atlantic fish, garden vegetables, and olive oil from Portuguese groves.', 'Peixe do Atlântico, legumes da horta e azeite de olivais portugueses.'], ['Wine & the rooftop', 'Vinho & o terraço', 'Discover Lisbon, Setúbal, and Tejo wines, one glass and one conversation at a time.', 'Descubra os vinhos de Lisboa, Setúbal e Tejo, um copo e uma conversa de cada vez.']] },
  wellness: { title: 'Spa & Wellness', pt: 'Spa & Bem-estar', line: 'Come back to yourself.', pl: 'Volte a si.', desc: 'A quieter kind of wellbeing. Unhurried rituals, warm limestone, and space to breathe.', pd: 'Uma forma mais tranquila de bem-estar. Rituais sem pressa, pedra calcária e espaço para respirar.', image: 'wellness', items: [['Restorative rituals', 'Rituais restauradores', 'A proposed collection of treatments inspired by Portuguese botanicals.', 'Uma coleção proposta de tratamentos inspirados na flora portuguesa.'], ['Movement, gently', 'Movimento suave', 'A morning stretch and a quiet walk through Lisbon’s historic streets.', 'Alongamentos pela manhã e um passeio pelas ruas históricas de Lisboa.'], ['Time for stillness', 'Tempo para a calma', 'Leave the schedule behind. Let the afternoon belong to you.', 'Deixe a agenda para trás. Faça da tarde um momento seu.']] },
  experiences: { title: 'Experiences', pt: 'Experiências', line: 'The city is only the beginning.', pl: 'A cidade é só o começo.', desc: 'Private walks, makers’ studios, regional wines. A considered collection of ways to get closer to Lisbon.', pd: 'Passeios privados, ateliers e vinhos regionais. Uma seleção cuidada para se aproximar de Lisboa.', image: 'neighborhood', items: [['Alfama, privately', 'Alfama, em privado', 'Follow a local through historic lanes, tiled façades, and quiet courtyards.', 'Siga um local pelas ruas históricas, fachadas de azulejo e pátios tranquilos.'], ['Artisan visits', 'Visitas a artesãos', 'Meet Lisbon’s ceramicists, textile makers, and contemporary craftspeople.', 'Conheça ceramistas, tecelãos e artesãos contemporâneos de Lisboa.'], ['Wines around Lisbon', 'Vinhos em redor de Lisboa', 'Discover the character of Lisbon and Setúbal through their vineyards and wines.', 'Descubra o caráter de Lisboa e Setúbal através das suas vinhas e vinhos.']] },
  neighborhood: { title: 'Lisbon Guide', pt: 'Guia de Lisboa', line: 'Let curiosity lead the way.', pl: 'Deixe-se guiar pela curiosidade.', desc: 'A city of tiled façades, steep lanes, and river light. Our starting points for discovering Lisbon at your own pace.', pd: 'Uma cidade de fachadas de azulejo, ruas íngremes e luz do rio. Sugestões para descobrir Lisboa ao seu ritmo.', image: 'neighborhood', items: [['Alfama & the castle', 'Alfama & o castelo', 'Begin among the old lanes beneath São Jorge Castle. Check access and opening times before visiting.', 'Comece pelas ruas antigas sob o Castelo de São Jorge. Consulte acessos e horários antes da visita.'], ['Baixa & Chiado', 'Baixa & Chiado', 'Wander between grand squares, bookshops, and independent boutiques. Pause for a coffee and let the streets set the pace.', 'Percorra praças amplas, livrarias e boutiques independentes. Pare para um café e siga o ritmo da cidade.'], ['Along the Tagus', 'Junto ao Tejo', 'Follow the river light toward Belém or simply find a quiet place to watch the water.', 'Siga a luz do rio em direção a Belém ou encontre um lugar tranquilo para contemplar a água.']] },
  gallery: { title: 'Gallery', pt: 'Galeria', line: 'A sense of the place.', pl: 'O espírito do lugar.', desc: `Light, texture, and a new perspective. Explore the AI-generated visual direction for ${HOTEL_NAME}.`, pd: `Luz, textura e uma nova perspetiva. Explore a direção visual gerada por IA para o ${HOTEL_NAME}.`, image: 'terrace', items: [] },
  about: { title: 'Our Story', pt: 'A Nossa História', line: 'A privileged perspective. A personal welcome.', pl: 'Uma perspetiva privilegiada. Um acolhimento pessoal.', desc: `${HOTEL_NAME} is conceived as an intimate five-star urban boutique hotel in Lisbon. A calm retreat above the energy of the streets, rooted in the culture and craft of Portugal.`, pd: `O ${HOTEL_NAME} é concebido como um hotel boutique urbano de cinco estrelas em Lisboa. Um refúgio tranquilo acima da energia das ruas, ligado à cultura e aos ofícios de Portugal.`, image: 'terrace', items: [['A sense of place', 'O sentido do lugar', 'Natural limestone, linen, warm wood, and considered references to Portuguese craft.', 'Pedra calcária, linho, madeira e referências cuidadas ao artesanato português.'], ['The art of slowing down', 'A arte de abrandar', 'Small moments matter: the first coffee, a book in the sun, a thoughtful recommendation.', 'Os pequenos momentos importam: o primeiro café, um livro ao sol, uma recomendação cuidada.'], ['Close to the heart', 'Perto do coração', 'Stay connected to Lisbon while making space for a quieter rhythm.', 'Mantenha-se ligado a Lisboa, com espaço para um ritmo mais tranquilo.']] },
  contact: { title: 'Contact', pt: 'Contactos', line: 'Your stay begins with a conversation.', pl: 'A sua estadia começa com uma conversa.', desc: 'Lisbon, Portugal. Hotel contact details and arrival directions will be added once confirmed.', pd: 'Lisboa, Portugal. Os contactos do hotel e as indicações de chegada serão adicionados após confirmação.', image: 'neighborhood', items: [['Reservations', 'Reservas', 'The existing hotel booking service will be connected here once its link is supplied.', 'O serviço de reservas existente será ligado aqui assim que o link for fornecido.'], ['Getting here', 'Como chegar', 'The exact hotel address and transport guidance are awaiting confirmation.', 'A morada exata do hotel e as indicações de transporte aguardam confirmação.'], ['Keep in touch', 'Fique em contacto', 'Email, telephone, and newsletter contact information will be available before launch.', 'O email, telefone e informações da newsletter estarão disponíveis antes do lançamento.']] },
  book: { title: 'Reserve Your Stay', pt: 'Reserve a Sua Estadia', line: 'Find your quiet in Lisbon.', pl: 'Encontre a sua calma em Lisboa.', desc: 'Choose your dates to explore the reservation preview. Live availability, confirmed rates, and secure payments await connection to the hotel’s existing booking service.', pd: 'Escolha as suas datas para explorar a pré-visualização. A disponibilidade, tarifas e pagamentos aguardam a ligação ao serviço de reservas existente do hotel.', image: 'suite', items: [] },
  privacy: { title: 'Privacy & Cookies', pt: 'Privacidade & Cookies', line: 'A thoughtful approach to privacy.', pl: 'Uma abordagem cuidada à privacidade.', desc: 'This concept does not use analytics, advertising cookies, or a newsletter subscription service. Reservation dates are used only in the on-screen preview and are not sent to a hotel booking system.', pd: 'Este conceito não utiliza analytics, cookies publicitários nem um serviço de subscrição. As datas são usadas apenas na pré-visualização e não são enviadas para um sistema de reservas.', image: 'terrace', items: [['Before launch', 'Antes do lançamento', 'The legal operator, contact address, retention periods, and booking provider privacy terms must be confirmed before accepting guest data.', 'A entidade responsável, contactos, prazos de conservação e termos do serviço de reservas devem ser confirmados antes de recolher dados.'], ['Analytics & consent', 'Analytics & consentimento', 'Optional tracking will remain disabled until the analytics service and consent choices are configured.', 'O acompanhamento opcional permanecerá desativado até serem configurados o serviço e as opções de consentimento.']] },
} satisfies Record<DetailKind, DetailContent>;

export function DetailPage({ kind }: { kind: DetailKind }) {
  const { t, siteConfig } = useHotel();
  const page = details[kind];

  const dynamicItems =
    kind === 'rooms'
      ? siteConfig.rooms.map((room) => [
          room.nameEn,
          room.namePt,
          room.descriptionEn,
          room.descriptionPt,
          room.rateEn,
          room.ratePt,
        ])
      : kind === 'contact'
        ? [
            page.items[0] ?? [],
            [
              'Getting here',
              'Como chegar',
              siteConfig.operations.contactAddress || (page.items[1]?.[2] ?? ''),
              siteConfig.operations.contactAddress || (page.items[1]?.[3] ?? ''),
            ],
            [
              'Keep in touch',
              'Fique em contacto',
              [siteConfig.operations.contactEmail, siteConfig.operations.contactPhone].filter(Boolean).join(' · ') ||
                (page.items[2]?.[2] ?? ''),
              [siteConfig.operations.contactEmail, siteConfig.operations.contactPhone].filter(Boolean).join(' · ') ||
                (page.items[2]?.[3] ?? ''),
            ],
          ]
        : page.items;

  return <main id="main-content" className="detail-page">
    <section className="detail-hero">
      <img src={hotelImages[page.image]} width={1792} height={1008} fetchPriority="high" alt={t(page.title + ' — AI concept image', page.pt + ' — imagem conceptual de IA')}/>
      <div className="detail-hero-shade"/>
      <div className="detail-hero-copy"><p className="eyebrow">{siteConfig.brand.hotelName.toUpperCase()}</p><h1>{t(page.title, page.pt)}</h1><p>{t(page.line, page.pl)}</p></div>
    </section>
    <section className="detail-summary"><p>{t(page.desc, page.pd)}</p>{kind !== 'book' && kind !== 'privacy' && <Link to="/book" className="text-link">{t('Plan your stay', 'Planeie a sua estadia')}<ArrowUpRight size={17}/></Link>}</section>
    {kind === 'book' && <section className="detail-booking"><BookingForm/></section>}
    {kind === 'gallery'
      ? <div className="detail-gallery">{Object.entries(hotelImages).map(([name, url]) => <figure key={name}><img src={url} alt={t(name + ' — AI concept image', 'Conceito gerado por IA: ' + name)} loading="lazy" width={1472} height={1104}/><figcaption>{t('AI-generated editorial concept image', 'Imagem conceptual editorial gerada por IA')}</figcaption></figure>)}</div>
      : <section className="detail-grid">{dynamicItems.map((item, index) => <article key={`${item[0] ?? index}-${index}`}><span className="detail-number">0{index + 1}</span><h2>{t(item[0] ?? '', item[1] ?? '')}</h2><p>{t(item[2] ?? '', item[3] ?? '')}</p>{kind === 'rooms' && <Link to="/book" className="text-link">{t(item[4] ?? 'Rate on request', item[5] ?? 'Tarifa sob consulta')}<ArrowUpRight size={14}/></Link>}</article>)}</section>}
    {siteConfig.brand.showConceptNotice && <p className="concept-caption">{t('Website concept. AI-generated imagery, films, and proposed amenities are illustrative and require hotel confirmation.', 'Conceito de website. As imagens, os vídeos gerados por IA e as comodidades propostas são ilustrativos e requerem confirmação do hotel.')}</p>}
  </main>;
}
