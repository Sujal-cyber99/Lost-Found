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
    location: { lat: 17.7879, lng: 83.3748 },
  },
  {
    id: 'stadium',
    name: 'GITAM Cricket Stadium',
    location: { lat: 17.7868, lng: 83.3778 },
  },
  {
    id: 'food',
    name: 'Food Court',
    location: { lat: 17.7879, lng: 83.3785 },
  },
];
