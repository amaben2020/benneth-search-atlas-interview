import { useState } from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';
import useSWR from 'swr';
import { fetcher } from '@/utils/fetcher';

interface Book {
  id: string;
  title: string;
  author: string;
  available: boolean;
}

export default function BooksList() {
  const [filter, setFilter] = useState('');

  const {
    data: books,
    isLoading,
    error,
  } = useSWR<Book[]>('/api/books', fetcher);

  const filteredBooks = books?.filter((book) =>
    book.author.toLowerCase().includes(filter.toLowerCase())
  );

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Something went wrong</p>;
  }

  return (
    <Layout>
      <div>
        <h2 className="text-2xl font-bold mb-4">Books List</h2>
        <input
          type="text"
          placeholder="Filter by author"
          className="border p-2 mb-4"
          onChange={(e) => setFilter(e.target.value)}
        />
        <ul className="space-y-4">
          {filteredBooks?.map((book) => (
            <li key={book.id} className="border p-4 rounded bg-white">
              <h3 className="text-xl">{book.title}</h3>
              <p>{book.author}</p>
              <p className={book.available ? 'text-green-500' : 'text-red-500'}>
                {book.available ? 'Available' : 'Checked Out'}
              </p>
              <Link
                href={`/books/${book.id}`}
                className="text-blue-500 underline"
              >
                View Details
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}
