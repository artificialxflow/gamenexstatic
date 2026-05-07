import { Character, Game } from './types';

export const GAMES: Game[] = [
  {
    id: 'hsr',
    name: 'Honkai: Star Rail',
    bannerUrl: 'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?auto=format&fit=crop&q=80&w=1200',
    iconUrl: 'https://api.placeholder.com/64/64',
    description: 'یک بازی نقش‌آفرینی نوبتی فانتزی فضایی که توسط HoYoverse ساخته شده است.'
  },
  {
    id: 'zzz',
    name: 'Zenless Zone Zero',
    bannerUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200',
    iconUrl: 'https://api.placeholder.com/64/64',
    description: 'یک بازی نقش‌آفرینی اکشن فانتزی شهری که توسط HoYoverse ساخته شده است.'
  },
  {
    id: 'gi',
    name: 'Genshin Impact',
    bannerUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200',
    iconUrl: 'https://api.placeholder.com/64/64',
    description: 'یک بازی نقش‌آفرینی اکشن جهان باز که توسط HoYoverse ساخته شده است.'
  },
  {
    id: 'ww',
    name: 'Wuthering Waves',
    bannerUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1200',
    iconUrl: 'https://api.placeholder.com/64/64',
    description: 'یک بازی نقش‌آفرینی اکشن جهان باز با تمرکز بر مبارزات سرعتی.'
  }
];

export const CHARACTERS: Character[] = [
  {
    id: '1',
    name: 'آکرون (Acheron)',
    gameId: 'hsr',
    tier: 'S+',
    element: 'Lighting',
    role: 'The Nihility',
    rarity: 5,
    imageUrl: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&q=80&w=400',
    stats: { hp: 1100, atk: 700, def: 400, spd: 101 },
    skills: [
      { name: 'Slashed Dream', description: 'دشمنان را با قدرت رعد و برق نابود می‌کند.', type: 'Active' },
      { name: 'Rainleaf', description: 'قدرت اتک را افزایش می‌دهد.', type: 'Passive' }
    ],
    bestTeams: ['2', '3']
  },
  {
    id: '2',
    name: 'کافکا (Kafka)',
    gameId: 'hsr',
    tier: 'S',
    element: 'Lighting',
    role: 'The Nihility',
    rarity: 5,
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    stats: { hp: 1050, atk: 650, def: 450, spd: 100 },
    skills: [
      { name: 'Midnight Tumult', description: 'آسیب تدریجی به دشمنان وارد می‌کند.', type: 'Active' }
    ],
    bestTeams: ['1', '3']
  },
  {
    id: '3',
    name: 'آونتورین (Aventurine)',
    gameId: 'hsr',
    tier: 'S+',
    element: 'Imaginary',
    role: 'The Preservation',
    rarity: 5,
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    stats: { hp: 1200, atk: 400, def: 800, spd: 105 },
    skills: [{ name: 'Shield of Fate', description: 'یک سپر قدرتمند برای یاران ایجاد می‌کند.', type: 'Ultimate' }],
    bestTeams: ['1', '2']
  },
  {
    id: '4',
    name: 'روبین (Robin)',
    gameId: 'hsr',
    tier: 'S',
    element: 'Physical',
    role: 'The Harmony',
    rarity: 5,
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    stats: { hp: 1000, atk: 500, def: 500, spd: 102 },
    skills: [{ name: 'Vox Harmonique', description: 'تمام یاران را تقویت کرده و نوبت آن‌ها را پیش می‌اندازد.', type: 'Ultimate' }],
    bestTeams: ['1', '2']
  }
];
