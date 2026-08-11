export type GameCategory =
  | 'strategy'
  | 'party'
  | 'family'
  | 'cooperative'
  | 'card'
  | 'euro';

export interface Game {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  category: GameCategory;
  minPlayers: number;
  maxPlayers: number;
  playTimeMinutes: number;
  minAge: number;
  complexity: 1 | 2 | 3 | 4 | 5;
  rating: number;
  reviewCount: number;
  year: number;
  publisher: string;
  featured?: boolean;
  imageColor: string;
}

export const CATEGORY_LABELS: Record<GameCategory, string> = {
  strategy: 'Стратегия',
  party: 'Пати',
  family: 'Семейные',
  cooperative: 'Кооператив',
  card: 'Карточные',
  euro: 'Евро',
};

export const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as GameCategory[];
