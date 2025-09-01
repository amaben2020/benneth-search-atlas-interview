import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import { fetcher } from '@/utils/fetcher';
import useSWR, { mutate } from 'swr';
import { useEffect } from 'react';

interface Book {
  id: string;
  title: string;
  author: string;
  available: boolean;
}

export default function BookDetails() {
  const router = useRouter();
  const { id } = router.query;

  const URL = `/api/books/${id}`;

  const { data: book, isLoading, error } = useSWR<Book>(URL, fetcher);

  const toggleAvailability = async () => {
    try {
      await fetch(URL, { method: 'PUT' });

      mutate(URL);
    } catch (error) {
      console.log(error);
      mutate(URL);
    }
  };

  useEffect(() => {
    if (book?.author === 'restricted-author') {
      router.push('/books');
    }
  }, [book?.author, router]);

  if (!book) return <p>Loading...</p>;

  return (
    <Layout>
      <div>
        <h2 className="text-2xl font-bold mb-4">{book.title}</h2>
        <p>{book.author}</p>
        <p className={book.available ? 'text-green-500' : 'text-red-500'}>
          {book.available ? 'Available' : 'Checked Out'}
        </p>
        <button
          onClick={toggleAvailability}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          disabled={isLoading}
        >
          {book.available ? 'Borrow' : 'Return'}
        </button>

        <p>{error && 'Something went wrong'}</p>
      </div>
    </Layout>
  );
}
