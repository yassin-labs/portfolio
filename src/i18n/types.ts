export const LANGUAGES = ['de', 'en'] as const;
export type Lang = (typeof LANGUAGES)[number];
export const DEFAULT_LANG: Lang = 'de';

/** A value that exists in every supported language. Missing a language is a compile error. */
export type Localized<T> = Record<Lang, T>;
