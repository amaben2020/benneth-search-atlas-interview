import { ReadingListContext } from '@/state/ReadingListContext';
import { useContext } from 'react';

const useStore = () => {
  const context = useContext(ReadingListContext);
  if (!context) {
    throw new Error('Context not found');
  }

  return context;
};

export default useStore;
