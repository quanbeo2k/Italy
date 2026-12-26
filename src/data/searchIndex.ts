import type { SearchEntry } from '../types/italy';
import { MACRO_REGIONS, HISTORICAL_FIGURES, HISTORY_TIMELINE } from './geographyHistory';
import { CULTURE_ASPECTS } from './culturePeople';
import { CUISINE_DISHES } from './cuisine';
import { LANDMARKS } from './landmarks';
import { AUTOMOTIVE_BRANDS } from './automotive';
import { FASHION_HOUSES } from './fashion';
import { SCIENCE_FIGURES, ITALIAN_UNIVERSITIES } from './science';
import { FUN_FACTS } from './funFacts';

export const SEARCH_INDEX: SearchEntry[] = [
  ...MACRO_REGIONS.map((region) => ({
    id: `region-${region.id}`,
    title: region.name,
    category: 'Địa lý & Vùng miền',
    summary: `${region.subtitle} — ${region.cities.join(', ')}`,
    keywords: [region.name, ...region.cities, region.highlight],
    targetSection: 'history' as const,
  })),
  ...HISTORY_TIMELINE.map((era) => ({
    id: `era-${era.id}`,
    title: `${era.period}: ${era.title}`,
    category: 'Lịch sử',
    summary: era.description,
    keywords: [era.period, era.title],
    targetSection: 'history' as const,
  })),
  ...HISTORICAL_FIGURES.map((fig) => ({
    id: `figure-${fig.id}`,
    title: fig.name,
    category: 'Nhân vật lịch sử',
    summary: `${fig.role} (${fig.era}) — ${fig.contribution}`,
    keywords: [fig.name, fig.role, fig.era],
    targetSection: 'history' as const,
  })),
  ...CULTURE_ASPECTS.map((aspect) => ({
    id: `culture-${aspect.id}`,
    title: aspect.title,
    category: 'Văn hóa & Con người',
    summary: aspect.subtitle,
    keywords: [aspect.title, aspect.subtitle, ...aspect.highlights],
    targetSection: 'culture' as const,
  })),
  ...CUISINE_DISHES.map((dish) => ({
    id: `dish-${dish.id}`,
    title: dish.name,
    category: 'Ẩm thực Ý',
    summary: `${dish.origin} — ${dish.ingredients.slice(0, 2).join(', ')}`,
    keywords: [dish.name, dish.origin, ...dish.ingredients, dish.story, dish.didYouKnow],
    targetSection: 'cuisine' as const,
    itemId: dish.id,
  })),
  ...LANDMARKS.map((landmark) => ({
    id: `landmark-${landmark.id}`,
    title: landmark.name,
    category: 'Danh lam thắng cảnh',
    summary: `${landmark.city} — ${landmark.highlights[0]}`,
    keywords: [landmark.name, landmark.city, landmark.mapLocationId],
    targetSection: 'landmarks' as const,
    itemId: landmark.id,
  })),
  ...AUTOMOTIVE_BRANDS.map((brand) => ({
    id: `auto-${brand.id}`,
    title: `${brand.name} (${brand.category})`,
    category: 'Siêu xe & Ô tô Ý',
    summary: `${brand.tagline} — Sáng lập: ${brand.founder}`,
    keywords: [brand.name, brand.founder, brand.headquarters, ...brand.famousModels],
    targetSection: 'supercars' as const,
    itemId: brand.id,
  })),
  ...FASHION_HOUSES.map((house) => ({
    id: `fashion-${house.id}`,
    title: house.name,
    category: 'Thời trang Milan',
    summary: `${house.city} (${house.founded}) — ${house.signature}`,
    keywords: [house.name, house.founder, house.city, house.iconicPiece],
    targetSection: 'fashion' as const,
    itemId: house.id,
  })),
  ...SCIENCE_FIGURES.map((sci) => ({
    id: `science-${sci.id}`,
    title: sci.name,
    category: 'Khoa học & Thành tựu',
    summary: `${sci.field} — ${sci.summary}`,
    keywords: [sci.name, sci.field, ...sci.achievements],
    targetSection: 'science' as const,
  })),
  ...ITALIAN_UNIVERSITIES.map((uni) => ({
    id: `uni-${uni.id}`,
    title: uni.name,
    category: 'Giáo dục Ý',
    summary: `Thành lập ${uni.founded} tại ${uni.city}`,
    keywords: [uni.name, uni.city, uni.founded],
    targetSection: 'science' as const,
  })),
  ...FUN_FACTS.map((fact) => ({
    id: `fact-${fact.id}`,
    title: fact.title,
    category: `Điều thú vị (${fact.category})`,
    summary: fact.summary,
    keywords: [fact.title, fact.category, fact.summary],
    targetSection: 'facts' as const,
  })),
];
