import { assetUrl } from '../lib/assets';

describe('assetUrl base-path resolution', () => {
  it('resolves root base paths cleanly without double slashes', () => {
    expect(assetUrl('/images/hero-italy.jpg', '/')).toBe(
      '/images/hero-italy.jpg'
    );
    expect(assetUrl('images/hero-italy.jpg', '/')).toBe(
      '/images/hero-italy.jpg'
    );
  });

  it('resolves GitHub Pages subpath base URLs cleanly', () => {
    expect(assetUrl('/images/supercar-ducati.jpg', '/Italy/')).toBe(
      '/Italy/images/supercar-ducati.jpg'
    );
    expect(assetUrl('images/food-pizza.jpg', '/Italy')).toBe(
      '/Italy/images/food-pizza.jpg'
    );
  });

  it('resolves relative ./ base paths for extracted ZIP offline HTML viewing', () => {
    expect(assetUrl('/images/hero-italy.jpg', './')).toBe(
      './images/hero-italy.jpg'
    );
    expect(assetUrl('audio/voice/stop-welcome.mp3', './')).toBe(
      './audio/voice/stop-welcome.mp3'
    );
  });
});
