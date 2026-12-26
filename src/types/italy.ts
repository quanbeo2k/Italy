export type ChapterId =
  | 'home'
  | 'map'
  | 'history'
  | 'culture'
  | 'cuisine'
  | 'landmarks'
  | 'supercars'
  | 'fashion'
  | 'science'
  | 'facts'
  | 'gallery'
  | 'quiz';

export interface ItalyLocation {
  id: string;
  name: string;
  region: string;
  lat: number;
  lng: number;
  tagline: string;
  summary: string;
  image: string;
  targetSection: ChapterId;
  tourStopId?: string;
}

export interface MacroRegion {
  id: string;
  name: string;
  subtitle: string;
  cities: string[];
  description: string;
  highlight: string;
}

export interface TimelineEra {
  id: string;
  period: string;
  title: string;
  description: string;
}

export interface HistoricalFigure {
  id: string;
  name: string;
  era: string;
  role: string;
  contribution: string;
}

export interface CultureAspect {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  story: string;
  highlights: string[];
}

export interface DishItem {
  id: string;
  name: string;
  origin: string;
  image: string;
  ingredients: string[];
  story: string;
  didYouKnow: string;
}

export interface LandmarkItem {
  id: string;
  name: string;
  city: string;
  coordinatesLabel: string;
  mapLocationId: string;
  image: string;
  history: string;
  highlights: string[];
  funFact: string;
}

export interface AutomotiveBrand {
  id: string;
  name: string;
  category: 'Supercar' | 'Hypercar' | 'Motorcycle' | 'GT & Sport';
  founded: string;
  headquarters: string;
  founder: string;
  tagline: string;
  philosophy: string;
  history: string;
  famousModels: string[];
  signatureTech: string[];
  globalImpact: string;
  accentColor: string;
  image: string;
  stats: {
    topSpeed: string;
    power: string;
    acceleration: string;
    heritageScore: number;
    engineeringScore: number;
    designScore: number;
  };
}

export interface FashionHouse {
  id: string;
  name: string;
  founded: string;
  city: string;
  founder: string;
  signature: string;
  story: string;
  iconicPiece: string;
}

export interface ScienceFigure {
  id: string;
  name: string;
  lifespan: string;
  field: string;
  summary: string;
  achievements: string[];
}

export interface UniversityItem {
  id: string;
  name: string;
  city: string;
  founded: string;
  distinction: string;
}

export interface FunFactItem {
  id: string;
  category: 'Kỷ lục' | 'Văn hóa' | 'Ẩm thực' | 'Lịch sử';
  title: string;
  summary: string;
  detail: string;
}

export type TransitionTheme =
  | 'rome'
  | 'venice'
  | 'tuscan'
  | 'cuisine'
  | 'supercar'
  | 'fashion'
  | 'science'
  | 'finale';

export interface TourStop {
  id: string;
  order: number;
  chapterId: ChapterId;
  badge: string;
  title: string;
  locationLabel: string;
  mapLocationId?: string;
  spotlightId?: string;
  transitionTheme: TransitionTheme;
  script: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  rankTitle: string;
  rankDescription: string;
}

export interface SearchEntry {
  id: string;
  title: string;
  category: string;
  summary: string;
  keywords: string[];
  targetSection: ChapterId;
  itemId?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Danh lam' | 'Ẩm thực' | 'Siêu xe' | 'Văn hóa & Thời trang';
  location: string;
  image: string;
  caption: string;
}
