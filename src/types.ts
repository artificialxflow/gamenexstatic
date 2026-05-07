export type Tier = 'S+' | 'S' | 'A' | 'B' | 'C' | 'D';

export interface Character {
  id: string;
  name: string;
  gameId: string;
  tier: Tier;
  element: string;
  role: string;
  rarity: number;
  imageUrl: string;
  stats: {
    hp: number;
    atk: number;
    def: number;
    spd: number;
  };
  skills: {
    name: string;
    description: string;
    type: 'Active' | 'Passive' | 'Ultimate';
  }[];
  bestTeams: string[]; // Character IDs
}

export interface Game {
  id: string;
  name: string;
  bannerUrl: string;
  iconUrl: string;
  description: string;
}
