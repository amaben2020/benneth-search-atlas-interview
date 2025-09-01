import { createContext } from 'react';
import { ReadingListStore } from './ReadingListStore';

type TReadingListStore = {
  store: ReadingListStore;
};
export const ReadingListContext = createContext<TReadingListStore | null>(null);
