export interface Pro {
  id: string;
  name: string;
  category: string;
  rating: number;
  price: number;
  lat: number;
  lng: number;
  status: 'available' | 'busy' | 'en-route';
  image?: string;
}

export interface Job {
  id: string;
  title: string;
  status: 'request-received' | 'pro-en-route' | 'work-in-progress' | 'completed';
  proId?: string;
  price?: number;
  description?: string;
}

