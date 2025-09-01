import { ReadingListStore } from '@/state/ReadingListStore';
import React, { useState } from 'react';

const AddBook = ({ readingList }: { readingList: ReadingListStore }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  const canAddBook = !title || !author;

  const handleCreateBook = () => {
    if (canAddBook) return;

    readingList.addBook(Date.now().toString(), title, author);
    setTitle('');
    setAuthor('');
  };

  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Book Title"
        className="border p-2 mr-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Author"
        className="border p-2 mr-2"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-blue-300 disabled:cursor-not-allowed"
        onClick={handleCreateBook}
        disabled={canAddBook}
      >
        Add Book
      </button>
    </div>
  );
};

export default AddBook;
