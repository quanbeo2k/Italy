/**
 * Resolves public asset paths against Vite's configured BASE_URL so images work
 * identically at root (`/`), in local dev, and on GitHub Pages subpaths (`/Italy/`).
 */
export function assetUrl(
  path: string,
  base: string = import.meta.env.BASE_URL || '/'
): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}
