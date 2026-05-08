export const COLORS = {
  primary: '#0F172A', // Midnight Blue
  accent: '#C5A059',  // Champagne Gold
  bg: '#F8FAFC',      // Off-White
  darkBg: '#020617',  // Deep Dark
  text: '#1E293B',    // Slate Gray
  muted: '#64748B',   // Muted Slate
};

export const FONT_SANS = "'Inter', sans-serif";
export const FONT_DISPLAY = "'Outfit', sans-serif";

export interface Car {
  id: string;
  name: string;
  category: 'Luxury' | 'Sport' | 'SUV' | 'Sedan';
  price: number;
  features: {
    transmission: 'Automatic' | 'Manual';
    fuel: 'Petrol' | 'Electric' | 'Hybrid';
    seats: number;
  };
  image: string;
}

export const CARS_DATA: Car[] = [
  {
    id: '1',
    name: 'Rolls-Royce Ghost',
    category: 'Luxury',
    price: 1500,
    features: {
      transmission: 'Automatic',
      fuel: 'Petrol',
      seats: 4,
    },
    image: 'https://images.unsplash.com/photo-1631215423777-62f44238779b?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '2',
    name: 'Porsche 911 Carrera',
    category: 'Sport',
    price: 850,
    features: {
      transmission: 'Automatic',
      fuel: 'Petrol',
      seats: 2,
    },
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Range Rover SV',
    category: 'SUV',
    price: 600,
    features: {
      transmission: 'Automatic',
      fuel: 'Hybrid',
      seats: 5,
    },
    image: 'https://images.unsplash.com/photo-1606148344132-841f3e790518?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '4',
    name: 'Mercedes-Benz S-Class',
    category: 'Luxury',
    price: 700,
    features: {
      transmission: 'Automatic',
      fuel: 'Hybrid',
      seats: 5,
    },
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '5',
    name: 'BMW i7',
    category: 'Luxury',
    price: 750,
    features: {
      transmission: 'Automatic',
      fuel: 'Electric',
      seats: 5,
    },
    image: 'https://images.unsplash.com/photo-1669460593000-845fba9d1641?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '6',
    name: 'Lamborghini Urus',
    category: 'SUV',
    price: 1200,
    features: {
      transmission: 'Automatic',
      fuel: 'Petrol',
      seats: 5,
    },
    image: 'https://images.unsplash.com/photo-1544636331-e26859203199?q=80&w=1000&auto=format&fit=crop',
  }
];
