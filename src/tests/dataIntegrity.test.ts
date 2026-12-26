import { CUISINE_DISHES } from '../data/cuisine';
import { LANDMARKS, ITALY_MAP_LOCATIONS } from '../data/landmarks';
import { AUTOMOTIVE_BRANDS } from '../data/automotive';
import { FASHION_HOUSES } from '../data/fashion';
import { TOUR_STOPS } from '../data/tourStops';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { GALLERY_ITEMS } from '../data/gallery';
import { CULTURE_ASPECTS } from '../data/culturePeople';
import { getImageSource } from '../data/imageSources';
import { SEARCH_INDEX } from '../data/searchIndex';

describe('CIAO ITALIA dataset integrity', () => {
  it('includes all 7 required Italian dishes with stories and origins', () => {
    const names = CUISINE_DISHES.map((d) => d.name.toLowerCase());
    expect(CUISINE_DISHES).toHaveLength(7);
    for (const expected of ['pizza', 'pasta', 'lasagna', 'risotto', 'gelato', 'tiramisu', 'espresso']) {
      expect(names.some((n) => n.includes(expected))).toBe(true);
    }
    for (const dish of CUISINE_DISHES) {
      expect(dish.story.length).toBeGreaterThan(60);
      expect(dish.ingredients.length).toBeGreaterThanOrEqual(3);
    }

    const allDishImages = CUISINE_DISHES.map((d) => d.image);
    expect(new Set(allDishImages).size).toBe(CUISINE_DISHES.length);
  });

  it('includes all 7 required landmarks linked to map locations', () => {
    expect(LANDMARKS).toHaveLength(7);
    const mapIds = new Set(ITALY_MAP_LOCATIONS.map((loc) => loc.id));
    for (const landmark of LANDMARKS) {
      expect(mapIds.has(landmark.mapLocationId)).toBe(true);
      expect(landmark.history.length).toBeGreaterThan(60);
    }
  });

  it('includes all 6 required Italian automotive and motorcycle brands', () => {
    const names = AUTOMOTIVE_BRANDS.map((b) => b.name);
    expect(AUTOMOTIVE_BRANDS).toHaveLength(6);
    for (const expected of ['Ferrari', 'Lamborghini', 'Maserati', 'Pagani', 'Alfa Romeo', 'Ducati']) {
      expect(names).toContain(expected);
    }
  });

  it('includes Milan fashion houses (Gucci, Prada, Versace, Armani, Dolce & Gabbana)', () => {
    const names = FASHION_HOUSES.map((f) => f.name);
    expect(FASHION_HOUSES).toHaveLength(5);
    for (const expected of ['Gucci', 'Prada', 'Versace', 'Armani', 'Dolce & Gabbana']) {
      expect(names).toContain(expected);
    }
  });

  it('provides ordered tour stops with non-empty Vietnamese scripts and 10 quiz questions', () => {
    expect(TOUR_STOPS.length).toBeGreaterThanOrEqual(15);
    expect(TOUR_STOPS[0].script).toMatch(/Xin chào mọi người/i);
    expect(QUIZ_QUESTIONS).toHaveLength(10);
    expect(SEARCH_INDEX.length).toBeGreaterThanOrEqual(30);
  });

  it('provides verified Wikimedia Commons author, license, and URL for every image', () => {
    const allImagePaths = new Set<string>([
      'images/hero-italy.jpg',
      'images/fashion-milan.jpg',
      'images/science-renaissance.jpg',
      ...CUISINE_DISHES.map((d) => d.image),
      ...LANDMARKS.map((l) => l.image),
      ...AUTOMOTIVE_BRANDS.map((b) => b.image),
      ...GALLERY_ITEMS.map((g) => g.image),
      ...CULTURE_ASPECTS.map((c) => c.image).filter((x): x is string => Boolean(x)),
    ]);

    for (const imgPath of allImagePaths) {
      const source = getImageSource(imgPath);
      expect(source, `Missing source citation for ${imgPath}`).toBeDefined();
      expect(source!.author.length).toBeGreaterThan(1);
      expect(source!.license.length).toBeGreaterThan(1);
      expect(source!.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    }
  });
});
