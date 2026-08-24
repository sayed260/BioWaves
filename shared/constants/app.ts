export const APP_VERSION = '8.12.0';

export interface LanguageOption {
  code: string;
  label: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'ar', label: 'AR' },
  { code: 'en', label: 'EN' },
  { code: 'jpn', label: 'JPN' },
  { code: 'fr', label: 'FR' },
];
