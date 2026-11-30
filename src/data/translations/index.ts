import en from './en';
import km from './km';
import type { Lang } from '../types';

/** Shape of a UI dictionary — derived from the English file. */
export type Dictionary = typeof en;
/** Keys of one section of the dictionary, e.g. UiKey<'nav'>. */
export type UiKey<S extends keyof Dictionary> = keyof Dictionary[S];

/**
 * To add a language:
 *   1. add its code to LANGUAGES in ../types.ts
 *   2. create ./<code>.ts typed as Dictionary
 *   3. register it below and add a translation for every Localized field
 */
export const dictionaries: Record<Lang, Dictionary> = { en, km };
