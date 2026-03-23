export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  type: 'fight' | 'appearance' | 'concert';
  link?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface Track {
  id: string;
  title: string;
  type: 'spotify' | 'youtube';
  embedId: string;
}
