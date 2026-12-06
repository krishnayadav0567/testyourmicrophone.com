// Modular translation loader for 40 high-demand and high-eCPM languages.
// Single source of truth: each locale lives in src/locales/<code>.json.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const localesDir = resolve(fileURLToPath(import.meta.url), '../../src/locales');

export const languageList = [
  { code: 'en', path: '', name: 'English', englishName: 'English', dir: 'ltr' },
  { code: 'de', path: 'de', name: 'Deutsch', englishName: 'German', dir: 'ltr' },
  { code: 'fr', path: 'fr', name: 'Français', englishName: 'French', dir: 'ltr' },
  { code: 'es', path: 'es', name: 'Español', englishName: 'Spanish', dir: 'ltr' },
  { code: 'it', path: 'it', name: 'Italiano', englishName: 'Italian', dir: 'ltr' },
  { code: 'nl', path: 'nl', name: 'Nederlands', englishName: 'Dutch', dir: 'ltr' },
  { code: 'ja', path: 'ja', name: '日本語', englishName: 'Japanese', dir: 'ltr' },
  { code: 'ko', path: 'ko', name: '한국어', englishName: 'Korean', dir: 'ltr' },
  { code: 'sv', path: 'sv', name: 'Svenska', englishName: 'Swedish', dir: 'ltr' },
  { code: 'no', path: 'no', name: 'Norsk', englishName: 'Norwegian', dir: 'ltr' },
  { code: 'da', path: 'da', name: 'Dansk', englishName: 'Danish', dir: 'ltr' },
  { code: 'fi', path: 'fi', name: 'Suomi', englishName: 'Finnish', dir: 'ltr' },
  { code: 'pl', path: 'pl', name: 'Polski', englishName: 'Polish', dir: 'ltr' },
  { code: 'pt', path: 'pt', name: 'Português', englishName: 'Portuguese', dir: 'ltr' },
  { code: 'ru', path: 'ru', name: 'Русский', englishName: 'Russian', dir: 'ltr' },
  { code: 'tr', path: 'tr', name: 'Türkçe', englishName: 'Turkish', dir: 'ltr' },
  { code: 'cs', path: 'cs', name: 'Čeština', englishName: 'Czech', dir: 'ltr' },
  { code: 'hu', path: 'hu', name: 'Magyar', englishName: 'Hungarian', dir: 'ltr' },
  { code: 'ro', path: 'ro', name: 'Română', englishName: 'Romanian', dir: 'ltr' },
  { code: 'el', path: 'el', name: 'Ελληνικά', englishName: 'Greek', dir: 'ltr' },
  { code: 'sk', path: 'sk', name: 'Slovenčina', englishName: 'Slovak', dir: 'ltr' },
  { code: 'bg', path: 'bg', name: 'Български', englishName: 'Bulgarian', dir: 'ltr' },
  { code: 'hr', path: 'hr', name: 'Hrvatski', englishName: 'Croatian', dir: 'ltr' },
  { code: 'sr', path: 'sr', name: 'Srpski', englishName: 'Serbian', dir: 'ltr' },
  { code: 'sl', path: 'sl', name: 'Slovenščina', englishName: 'Slovenian', dir: 'ltr' },
  { code: 'lt', path: 'lt', name: 'Lietuvių', englishName: 'Lithuanian', dir: 'ltr' },
  { code: 'ca', path: 'ca', name: 'Català', englishName: 'Catalan', dir: 'ltr' },
  { code: 'uk', path: 'uk', name: 'Українська', englishName: 'Ukrainian', dir: 'ltr' },
  { code: 'zh-cn', path: 'zh-cn', name: '简体中文', englishName: 'Chinese (Simplified)', dir: 'ltr' },
  { code: 'zh-tw', path: 'zh-tw', name: '繁體中文', englishName: 'Chinese (Traditional)', dir: 'ltr' },
  { code: 'ar', path: 'ar', name: 'العربية', englishName: 'Arabic', dir: 'rtl' },
  { code: 'he', path: 'he', name: 'עברית', englishName: 'Hebrew', dir: 'rtl' },
  { code: 'fa', path: 'fa', name: 'فارسی', englishName: 'Persian', dir: 'rtl' },
  { code: 'th', path: 'th', name: 'ไทย', englishName: 'Thai', dir: 'ltr' },
  { code: 'vi', path: 'vi', name: 'Tiếng Việt', englishName: 'Vietnamese', dir: 'ltr' },
  { code: 'id', path: 'id', name: 'Bahasa Indonesia', englishName: 'Indonesian', dir: 'ltr' },
  { code: 'ms', path: 'ms', name: 'Bahasa Melayu', englishName: 'Malay', dir: 'ltr' },
  { code: 'fil', path: 'fil', name: 'Filipino', englishName: 'Filipino', dir: 'ltr' },
  { code: 'hi', path: 'hi', name: 'हिन्दी', englishName: 'Hindi', dir: 'ltr' },
  { code: 'bn', path: 'bn', name: 'বাংলা', englishName: 'Bengali', dir: 'ltr' }
];

export const allLocales = Object.fromEntries(
  languageList.map(({ code }) => {
    const filePath = resolve(localesDir, `${code}.json`);
    const data = JSON.parse(readFileSync(filePath, 'utf8'));
    return [code, data];
  })
);
