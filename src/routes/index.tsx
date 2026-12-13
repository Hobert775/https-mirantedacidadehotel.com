import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/components/hotel/hotel-content';
import { HOTEL_CITY, HOTEL_NAME, SITE_URL } from '@/components/hotel/hotel-context';
import { hotelImages } from '@/components/hotel/hotel-media';

export const Route = createFileRoute('/')({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: `${HOTEL_NAME} | A quieter way to see Lisbon` },
    { name: 'description', content: 'An intimate five-star urban boutique hotel concept in Lisbon, Portugal. Quiet rooms, Portuguese dining, wellness, and a new perspective above the city.' },
    { property: 'og:title', content: `${HOTEL_NAME} | Lisbon, from a higher perspective` },
    { property: 'og:description', content: 'A calm retreat above Lisbon. Discover quiet rooms, Portuguese dining, wellness, and considered local experiences.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: SITE_URL + hotelImages.terrace },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: SITE_URL + hotelImages.terrace },
    { property: 'og:url', content: SITE_URL + '/' },
  ], links: [{ rel: 'canonical', href: SITE_URL + '/' }], scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Hotel', name: HOTEL_NAME, description: 'A five-star urban boutique hotel concept in Lisbon, Portugal.', address: { '@type': 'PostalAddress', addressLocality: HOTEL_CITY, addressCountry: 'PT' }, availableLanguage: ['English', 'Portuguese'] }) }] }),
  component: HomePage,
});
