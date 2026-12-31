import type { CollectionCourseCode } from '../collectionBridge';

export type FlashcardCategory =
  | 'Escenario real'
  | 'Error común'
  | 'Decisión técnica'
  | 'Concepto clave';

export interface FlashcardItem {
  id: string;
  moduleRef: string;
  category: FlashcardCategory;
  front: string;
  back: string;
  takeaway: string;
}

export interface CourseFlashcardDeck {
  courseCode: CollectionCourseCode;
  officialCode: string;
  deckTitle: string;
  deckSubtitle: string;
  cards: FlashcardItem[];
}
