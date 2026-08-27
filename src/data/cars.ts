export type Car = {
  id: string;
  name: string;
  className: string;
  tagline: string;
  price: number;
  color: string;
  accent: string;
  topSpeed: number;
  acceleration: number;
  handling: number;
  boost: number;
  locked?: boolean;
};

export const cars: Car[] = [
  { id: 'vanta', name: 'Vanta R1', className: 'STARTER // COUPE', tagline: 'The city is your warm-up lap.', price: 0, color: '#68efff', accent: '#625df6', topSpeed: 72, acceleration: 76, handling: 80, boost: 70 },
  { id: 'sable', name: 'Sable GT', className: 'CIRCUIT // GT', tagline: 'Long legs. Short patience.', price: 900, color: '#ff7a59', accent: '#ffcf65', topSpeed: 91, acceleration: 68, handling: 62, boost: 84 },
  { id: 'ion', name: 'Ion Kestrel', className: 'VOLT // HYPER', tagline: 'A lightning strike with headlights.', price: 1600, color: '#bf9cff', accent: '#65f6db', topSpeed: 98, acceleration: 89, handling: 73, boost: 93 },
  { id: 'morrow', name: 'Morrow XR', className: 'GHOST // RALLY', tagline: 'Find grip where the map ends.', price: 2400, color: '#f2e4bf', accent: '#ff755f', topSpeed: 86, acceleration: 92, handling: 94, boost: 64 },
];

export const defaultProfile = { credits: 640, unlockedCars: ['vanta'], selectedCar: 'vanta', settings: { screenShake: true, reducedMotion: false, audio: true } };
export type Profile = typeof defaultProfile;