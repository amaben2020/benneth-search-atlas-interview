import { ReadingListContext } from '@/state/ReadingListContext';
import { ReadingListStore } from '@/state/ReadingListStore';
import { useLocalObservable } from 'mobx-react-lite';
import React, { ReactNode } from 'react';

const ReadingListProvider = ({ children }: { children: ReactNode }) => {
  const store = useLocalObservable(() => new ReadingListStore());
  return (
    <ReadingListContext.Provider
      value={{
        store,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
};

export default ReadingListProvider;
