import terrace from '@/assets/lisbon-terrace.webp.asset.json';
import suite from '@/assets/lisbon-suite.webp.asset.json';
import wellness from '@/assets/lisbon-wellness.webp.asset.json';
import neighborhood from '@/assets/lisbon-neighborhood.webp.asset.json';
import room from '@/assets/room.asset.json';
import dining from '@/assets/dining.asset.json';
import arrivalFilm from '@/assets/lisbon-arrival.mp4.asset.json';
import wellnessFilm from '@/assets/lisbon-wellness-film.mp4.asset.json';

export const hotelImages = {
  terrace: terrace.url,
  suite: suite.url,
  wellness: wellness.url,
  neighborhood: neighborhood.url,
  room: room.url,
  dining: dining.url,
  exteriorHero: '/images/hero-hotel-exterior.jpg',
  teamArrival: '/images/hotel-team-arrival.jpg',
};

export const hotelVideos = {
  arrival: arrivalFilm.url,
  wellness: wellnessFilm.url,
};

export type HotelImageKey = keyof typeof hotelImages;
