import { SUBPAGE_I18N_EUROPE } from './subpage-i18n-europe.mjs';
import { SUBPAGE_I18N_GLOBAL } from './subpage-i18n-global.mjs';
import { SUBPAGE_I18N_EXPANDED } from './subpage-i18n-expanded.mjs';

export const SUBPAGE_TYPES = ['windows', 'mac', 'teams', 'airpods'];

export const SUBPAGE_I18N = {
  ...SUBPAGE_I18N_EUROPE,
  ...SUBPAGE_I18N_GLOBAL,
  ...SUBPAGE_I18N_EXPANDED
};

export function getSubpageData(code, pageType) {
  const localePack = SUBPAGE_I18N[code];
  if (!localePack || !localePack[pageType]) {
    throw new Error(`Missing localized subpage data for locale="${code}", pageType="${pageType}"`);
  }
  return localePack[pageType];
}
