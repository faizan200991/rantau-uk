/** Central asset manifest. Files live in public/assets/. Missing files render a neutral placeholder. */
export type AssetSpec = { file: string; w: number; h: number; kind: 'hero' | 'community' | 'festival' | 'committee' | 'history' | 'vector' };
const s = (file: string, w: number, h: number, kind: AssetSpec['kind']): [string, AssetSpec] => [file.replace(/\.\w+$/, ''), { file, w, h, kind }];
const years = [1998, 2001, 2006, 2012, 2017, 2020, 2023, 2026];
export const assets: Record<string, AssetSpec> = Object.fromEntries([
  s('hero-journey.webp', 1672, 941, 'hero'), s('hero-kl.webp', 768, 512, 'hero'), s('hero-london.webp', 768, 512, 'hero'),
  s('wau-bulan.svg', 300, 430, 'vector'), s('pattern-songket.svg', 32, 32, 'vector'),
  ...[1, 2, 3].map((n) => s(`community-0${n}.webp`, 768, 512, 'community')),
  s('festival-01.webp', 768, 512, 'festival'), ...[2,3,4].map(n => s(`festival-0${n}.webp`, 1200, 900, 'festival')),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => s(`committee-0${n}.webp`, 960, 1200, 'committee')),
  ...years.map((y) => s(`history-${y}.webp`, 1200, 900, 'history')),
]);
