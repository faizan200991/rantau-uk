import content from '../content/content-v2.0.reference.json';
import ms from '../i18n/ms.json';
import ui from '../i18n/ui.json';
export { content, ms };
export type Pair = { en: string; ms: string };
export const u = (k: string): Pair => ({ en: (ui.en as Record<string, string>)[k] ?? k, ms: (ui.ms as Record<string, string>)[k] ?? k });
