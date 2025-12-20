export type Building = {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
  };
};

export const buildings: Building[] = [
  {
    id: 'lib',
    name: 'Knowledge Resource Center',
    location: { lat: 17.7915, lng: 83.381 },
  },
  {
    id: 'gim',
    name: 'GIMSR Hospital',
    location: { lat: 17.788, lng: 83.378 },
  },
  {
    id: 'stadium',
    name: 'GITAM Cricket Stadium',
    location: { lat: 17.7831, lng: 83.3708 },
  },
  {
    id: 'food',
    name: 'Food Court',
    location: { lat: 17.790, lng: 83.383 },
  },
];
