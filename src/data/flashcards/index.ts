import {
  isValidCollectionCourseCode,
  type CollectionCourseCode,
} from '../collectionBridge';
import { AI_AND_MEDIA_FLASHCARD_DECKS } from './aiAndMediaDecks';
import { BUSINESS_DESIGN_WRITING_FLASHCARD_DECKS } from './businessDesignWritingDecks';
import type { CourseFlashcardDeck } from './types';

export type { CourseFlashcardDeck, FlashcardCategory, FlashcardItem } from './types';

export const COURSE_FLASHCARD_DECKS: Record<CollectionCourseCode, CourseFlashcardDeck> = {
  ...AI_AND_MEDIA_FLASHCARD_DECKS,
  ...BUSINESS_DESIGN_WRITING_FLASHCARD_DECKS,
};

export function normalizeToCollectionCode(code: string): CollectionCourseCode | null {
  const upper = code.trim().toUpperCase();
  const normalized = upper.startsWith('AU-') ? `NX-${upper.slice(3)}` : upper;
  return isValidCollectionCourseCode(normalized) ? normalized : null;
}

export function getCourseFlashcardDeck(code: string): CourseFlashcardDeck | null {
  const normalized = normalizeToCollectionCode(code);
  return normalized ? COURSE_FLASHCARD_DECKS[normalized] : null;
}
