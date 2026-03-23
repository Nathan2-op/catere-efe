import { Event, Product, Track } from './types';

export const EVENTS: Event[] = [
  {
    id: '1',
    title: 'The Main Event: Championship Fight',
    date: '2026-05-01T20:00:00',
    location: 'Las Vegas, NV',
    type: 'fight',
    link: '#'
  },
  {
    id: '2',
    title: 'Live Stream: Music & Q&A',
    date: '2026-04-15T18:00:00',
    location: 'Twitch',
    type: 'appearance',
    link: '#'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Machala "Champion" Tee',
    price: 35,
    image: 'https://picsum.photos/seed/merch1/400/500',
    category: 'Apparel'
  },
  {
    id: '2',
    name: 'Official Fight Hoodie',
    price: 65,
    image: 'https://picsum.photos/seed/merch2/400/500',
    category: 'Apparel'
  },
  {
    id: '3',
    name: 'Machala Snapback',
    price: 25,
    image: 'https://picsum.photos/seed/merch3/400/500',
    category: 'Accessories'
  }
];

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Machala',
    type: 'spotify',
    embedId: '3n3Pp3Yv0_spotify_id_placeholder' // Real Spotify IDs are needed, using placeholder format
  },
  {
    id: '2',
    title: 'Machala - Official Video',
    type: 'youtube',
    embedId: 'dQw4w9WgXcQ' // Example YouTube ID
  }
];

export const SOCIAL_LINKS = {
  twitch: 'https://twitch.tv/machala',
  instagram: 'https://instagram.com/machala',
  twitter: 'https://twitter.com/machala',
  spotify: 'https://spotify.com/artist/machala',
  youtube: 'https://youtube.com/machala'
};
