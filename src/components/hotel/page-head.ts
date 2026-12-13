import { details, type DetailKind } from './detail-page';
import { HOTEL_NAME, SITE_URL } from './hotel-context';
import { hotelImages } from './hotel-media';

export function pageHead(kind: DetailKind) {
  const page = details[kind];
  const url = `${SITE_URL}/${kind}`;
  const title = `${page.title} | ${HOTEL_NAME}`;
  return {
    meta: [
      { title },
      { name: 'description', content: page.desc },
      { property: 'og:title', content: title },
      { property: 'og:description', content: page.line },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: SITE_URL + hotelImages[page.image] },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: SITE_URL + hotelImages[page.image] },
    ],
    links: [{ rel: 'canonical', href: url }],
  };
}
