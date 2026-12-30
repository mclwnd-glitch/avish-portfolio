// Utility to resolve public assets properly on both local dev (/) and GitHub Pages (/avish-portfolio/)
export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}
