/**
 * Localization types for bilingual/multilingual content
 * Arabic is the primary language; all content must have Arabic text
 */

import { Language } from './enums.js';

/**
 * Bilingual text with required Arabic and optional English
 * This is the core text type used throughout the system
 */
export interface BilingualText {
  /** Arabic text (required - primary language) */
  ar: string;
  /** English text (optional) */
  en?: string;
}

/**
 * Fully localized text supporting all system languages
 */
export interface LocalizedText {
  /** Arabic text (required - primary language) */
  ar: string;
  /** English text */
  en?: string;
  /** Spanish text */
  es?: string;
  /** French text */
  fr?: string;
  /** Indonesian text */
  id?: string;
  /** Turkish text */
  tr?: string;
  /** Urdu text */
  ur?: string;
}

/**
 * Scenario option content (situation + two choices)
 */
export interface ScenarioContent {
  /** The situation description (max 200 characters) */
  situation: string;
  /** Option A text (max 100 characters) */
  optionA: string;
  /** Option B text (max 100 characters) */
  optionB: string;
}

/**
 * Bilingual scenario content
 */
export interface BilingualScenarioContent {
  /** Arabic content (required) */
  ar: ScenarioContent;
  /** English content (optional) */
  en?: ScenarioContent;
}

/**
 * Fully localized scenario content
 */
export interface LocalizedScenarioContent {
  /** Arabic content (required) */
  ar: ScenarioContent;
  /** English content */
  en?: ScenarioContent;
  /** Spanish content */
  es?: ScenarioContent;
  /** French content */
  fr?: ScenarioContent;
  /** Indonesian content */
  id?: ScenarioContent;
  /** Turkish content */
  tr?: ScenarioContent;
  /** Urdu content */
  ur?: ScenarioContent;
}

/**
 * Get text in a specific language with fallback to Arabic
 */
export function getText(text: LocalizedText, language: Language): string {
  return text[language] ?? text.ar;
}

/**
 * Get scenario content in a specific language with fallback to Arabic
 */
export function getScenarioContent(
  content: LocalizedScenarioContent,
  language: Language
): ScenarioContent {
  return content[language] ?? content.ar;
}

/**
 * Create a bilingual text object
 */
export function createBilingualText(ar: string, en?: string): BilingualText {
  const text: BilingualText = { ar };
  if (en !== undefined) {
    text.en = en;
  }
  return text;
}

/**
 * Type guard to check if text has English translation
 */
export function hasEnglish(text: BilingualText): text is BilingualText & { en: string } {
  return text.en !== undefined && text.en.length > 0;
}

/**
 * Type guard to check if content has a specific language
 */
export function hasLanguage<T extends LocalizedText | LocalizedScenarioContent>(
  content: T,
  language: Language
): boolean {
  return content[language] !== undefined;
}
