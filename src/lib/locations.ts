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
    location: { lat: 17.7875, lng: 83.3765 },
  },
  {
    id: 'gim',
    name: 'GIMSR Hospital',
    location: { lat: 17.7865, lng: 83.3778 },
  },
  {
    id: 'stadium',
    name: 'GITAM Cricket Stadium',
    location: { lat: 17.7865, lng: 83.3765 },
  },
  {
    id: 'food',
    name: 'Food Court',
    location: { lat: 17.7875, lng: 83.3778 },
  },
];
