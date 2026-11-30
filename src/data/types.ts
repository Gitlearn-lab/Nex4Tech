/** Supported languages. Add a new code here (and a dictionary in ./translations) to add a language. */
export const LANGUAGES = ['en', 'km'] as const;
export type Lang = (typeof LANGUAGES)[number];

/** A piece of content written in every supported language. */
export type Localized = Record<Lang, string>;
export type LocalizedList = Record<Lang, string[]>;
